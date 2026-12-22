// Französischkurs A1 – Teil 3 (zusätzliche Alltags-Kapitel, kostenlos)
(function(){
var D = FZ, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, gn = D.gn, gc = D.gc;

D.add({ id: "a1-metro", lv: "A1", t: ["Métro, bus und nach dem Weg fragen", "Métro, bus et demander son chemin"], s: ["Fahrkarte kaufen, einsteigen, nach dem Weg fragen und ihn erklären.", "Acheter un ticket, monter, demander et expliquer le chemin."], k: "metro bus weg wegbeschreibung billet ticket navigo station ligne tout droit gauche droite changer ou est comment aller chemin",
  b: [
    p("**Ziel dieses Kapitels:** Du fragst nach dem Weg, verstehst eine Wegbeschreibung und kaufst eine Fahrkarte für die Métro. Zuerst fährt Oratio allein zur Place de la République."),
    D.story("Seul dans le métro", [
      ["Un samedi, Oratio doit retrouver Lina à la **place de la République**. Pour le travail, il a un abonnement, mais celui-ci a expiré hier. À la station **Jourdain**, il s'arrête devant le distributeur. Il choisit « **Ticket t+** » et paie **deux euros cinquante** (environ). Il demande à une dame : « Excusez-moi, je dois **valider** le ticket ? » – « Oui, monsieur. Passez-le devant le lecteur, la porte s'ouvre. »", "An einem Samstag soll Oratio Lina an der **Place de la République** treffen. Für die Arbeit hat er ein Abo, aber das ist gestern abgelaufen. An der Station **Jourdain** bleibt er vor dem Automaten stehen. Er wählt „**Ticket t+**“ und zahlt **zwei Euro fünfzig** (ungefähr). Er fragt eine Dame: „Entschuldigung, muss ich die Fahrkarte **entwerten**?“ – „Ja, mein Herr. Halten Sie sie vor das Lesegerät, dann öffnet sich die Tür.“"],
      ["Sur le quai, le panneau affiche : « **Direction Châtelet** – 2 minutes ». La rame arrive. Oratio monte, s'assoit et suit les stations sur le plan : **Pyrénées, Belleville, Goncourt, République**. À République, il **descend**. Il est un peu perdu dans les couloirs. Il demande à un jeune homme : « Pardon, comment sortir place de la République ? » – « **Allez tout droit**, puis **tournez à gauche**. Vous verrez les panneaux. » – « Merci ! » – « Je vous en prie. »", "Auf dem Bahnsteig zeigt die Tafel: „**Richtung Châtelet** – 2 Minuten“. Der Zug kommt. Oratio steigt ein, setzt sich und folgt den Stationen auf dem Plan: **Pyrénées, Belleville, Goncourt, République**. In République **steigt er aus**. In den Gängen ist er etwas verloren. Er fragt einen jungen Mann: „Verzeihung, wie komme ich zum Ausgang Place de la République?“ – „**Gehen Sie geradeaus**, dann **biegen Sie links ab**. Sie sehen dann die Schilder.“ – „Danke!“ – „Gern geschehen.“"],
      ["À République, Lina l'attend à la sortie. « Tu es à l'heure ! Comment c'était ? » – « Bien. J'ai demandé deux fois mon chemin, et tout le monde m'a aidé. » Lina rit. « Les Parisiens ont mauvaise réputation, mais ils aiment aider. Même si on ne le dit pas. » Ils marchent **tout droit** jusqu'au canal, puis **à droite** vers un petit café. « Et maintenant, dit Lina, le meilleur croque-monsieur du quartier. »", "An der République wartet Lina am Ausgang. „Du bist pünktlich! Wie war's?“ – „Gut. Ich habe zweimal nach dem Weg gefragt, und alle haben mir geholfen.“ Lina lacht. „Die Pariser haben einen schlechten Ruf, aber sie helfen gern. Auch wenn man es nicht sagt.“ Sie gehen **geradeaus** bis zum Kanal, dann **rechts** zu einem kleinen Café. „Und jetzt“, sagt Lina, „gibt es das beste Croque-Monsieur des Viertels.“"]
    ], "→ Les Parisiens ont mauvaise réputation, mais ils aiment aider – et le meilleur croque-monsieur du quartier attend."),
    voc("Les transports", [
      ["le métro / le bus / le tramway", "U-Bahn / Bus / Straßenbahn"], ["le RER / le train", "S-Bahn (Region) / Zug"], ["la station / l'arrêt", "Station / Haltestelle"], ["la ligne / le quai", "Linie / Bahnsteig"],
      ["le ticket / le billet", "Fahrschein / Ticket"], ["le pass Navigo", "Monatskarte (Navigo)"], ["valider", "entwerten"], ["changer", "umsteigen"], ["monter / descendre", "einsteigen / aussteigen"],
      ["le plan / l'horaire", "Plan / Fahrplan"], ["le retard", "Verspätung"], ["à pied / à vélo", "zu Fuß / mit dem Rad"]
    ]),
    voc("Le chemin", [
      ["à gauche / à droite", "links / rechts"], ["tout droit", "geradeaus"], ["la première / deuxième rue", "die erste / zweite Straße"], ["au feu / au carrefour", "an der Ampel / an der Kreuzung"],
      ["en face de", "gegenüber von"], ["à côté de / derrière / devant", "neben / hinter / vor"], ["jusqu'à", "bis zu"], ["traverser", "überqueren"], ["tourner", "abbiegen"], ["C'est loin ? / C'est près ?", "Ist es weit? / Ist es nah?"]
    ]),
    tb(["Frage", "Antwort"], [
      ["Pour aller à la gare, s'il vous plaît ?", "Allez tout droit, puis tournez à gauche."],
      ["Où est l'arrêt de bus ?", "Là, en face de la banque."],
      ["C'est loin ?", "Non, cinq minutes à pied."],
      ["Quelle ligne va à République ?", "La ligne 3 ou la 11."],
      ["Où dois-je changer ?", "À Belleville."],
      ["Un ticket coûte combien ?", "Environ deux euros cinquante."]
    ]),
    dlg("Demander son chemin", [
      ["Oratio", "Excusez-moi, comment aller à la place de la République ?", "Entschuldigung, wie komme ich zur Place de la République?"],
      ["Passante", "Prenez la deuxième rue à gauche, puis allez tout droit.", "Nehmen Sie die zweite Straße links, dann geradeaus."],
      ["Oratio", "C'est loin ?", "Ist es weit?"],
      ["Passante", "Non, dix minutes à pied.", "Nein, zehn Minuten zu Fuß."],
      ["Oratio", "Merci beaucoup !", "Vielen Dank!"],
      ["Passante", "Je vous en prie.", "Gern geschehen."]
    ]),
    D.krass([
      ["**Pariser Métro:** Es gibt 16 Linien und über 300 Stationen. Man benutzt ein **Ticket t+** (ca. 2,50 €, Preise ändern sich) oder die Karte **Navigo** (Monats-/Wochenkarte). **Ohne gültiges Ticket** fahren (*fraude*) kostet etwa **50 €** Strafe (die Höhe kann sich ändern): Kontrolleure stehen oft an den Ausgängen.", "Métro : 16 lignes, ticket t+, pass Navigo ; amende d'environ 50 € sans ticket."],
      ["**Richtung statt Endstation:** In Paris sagt man die **Richtung**, nicht die Station: *« Direction Mairie des Lilas »*. Auf den Plänen siehst du die **Endstation** der Linie in deiner Fahrtrichtung. Ein guter Trick: *Je vais en direction de …*", "On suit la **direction** (terminus)."],
      ["**Türen:** Wenn die Métro hält, **drücken** viele Leute auf den Türknopf (je nach Zug) oder ziehen am Hebel. Beim Aussteigen sagt man leise: *« Pardon »*. Wer im Weg steht, wird freundlich weitergeschoben.", "Dans le métro : *Pardon*, ouvrir la porte."]
    ]),
    D.tief(["Vertiefung: Imperativ und Orte", "Approfondissement : impératif et lieux"], [
      ["**Wegbeschreibung = Imperativ (vous):** *Allez tout droit.* *Tournez à gauche.* *Prenez la deuxième rue.* *Traversez la place.* Im Imperativ fehlt das Pronomen; bei -er-Verben fällt das -s weg (**tu**: *Va tout droit.* – **vous**: *Allez…*).", "**Impératif** sans pronom."],
      ["**Zu + Ort:** *aller **à la** gare*, *aller **au** marché* (à + le), *aller **aux** Halles* (à + les), *aller **à l'**hôpital*. Bei Städten: *à Paris*, bei Ländern: *en France*, *au Japon*.", "**à + article** : à la, au, aux, à l'."],
      ["**Wie weit?** *C'est à cinq minutes à pied.* *C'est à deux stations d'ici.* *C'est à 300 mètres.* **à** + Entfernung.", "**Distance** : à + temps/mètres."],
      ["**Fragen höflich:** *Excusez-moi, pour aller à … ?* *Pouvez-vous m'aider ?* *Savez-vous où est … ?* Nach *Savez-vous* bleibt die Wortstellung normal: *Savez-vous où **est** la gare ?*", "**Questions polies** : Excusez-moi, pour aller à … ?"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio fährt mit dem Taxi zur République.", false, "Falsch: mit der **Métro**."),
      tf("Er muss in Belleville umsteigen.", false, "Nein: Die Linie 11 fährt direkt von Jourdain nach République."),
      tf("Lina wartet am Ausgang auf Oratio.", true, "Ja.")
    ]),
    xg("Weg und Verkehr", "Chemin et transports", [
      mc("Wie fragt man nach dem Weg?", ["Pour aller à la gare, s'il vous plaît ?", "Comment tu t'appelles ?", "Quel âge avez-vous ?", "C'est combien ?"], 0, "Pour aller à … ?"),
      mc("*Tout droit* bedeutet …", ["geradeaus", "links", "rechts", "zurück"], 0, "tout droit = geradeaus."),
      mc("Was macht man mit dem Ticket in der Métro?", ["Es entwerten (valider)", "Es wegwerfen", "Es essen", "Es verschenken"], 0, "valider."),
      mc("Welche Form ist richtig? Je vais ___ marché.", ["au", "à le", "aux", "à la"], 0, "à + le = au."),
      gap("Allez ___ droit. (geradeaus)", "tout", "tout droit."),
      gap("Je vais ___ la gare. (zu)", "à", "aller à la gare."),
      gap("Tournez à ___ . (links)", "gauche", "à gauche."),
      gap("___ la deuxième rue. (nehmen, Imperativ, vous)", "prenez", "Prenez…"),
      ord(["Pour", "aller", "à", "la", "gare", ",", "s'il", "vous", "plaît", "?"], "Pour aller à la gare , s'il vous plaît ?"),
      mat([["à gauche", "links"], ["à droite", "rechts"], ["tout droit", "geradeaus"], ["l'arrêt", "Haltestelle"], ["changer", "umsteigen"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("Welcher Satz ist richtig?", ["Savez-vous où est la gare ?", "Savez-vous est où la gare ?", "Savez-vous la gare où est ?", "Savez est vous où la gare ?"], 0, "normale Wortstellung."),
      mc("Wie viel kostet Schwarzfahren in Paris ungefähr?", ["50 Euro", "5 Euro", "500 Euro", "nichts"], 0, "50 €."),
      mc("*Direction Mairie des Lilas* bedeutet …", ["Richtung Mairie des Lilas", "ab Mairie des Lilas", "gegen Mairie des Lilas", "bei Mairie des Lilas"], 0, "Richtung."),
      gn("Je vais ___ États-Unis. (in die, Plural)", "aux", "aux États-Unis."),
      gn("C'est ___ cinq minutes à pied. (in, Entfernung)", "à", "à cinq minutes."),
      ord(["Allez", "tout", "droit", ",", "puis", "tournez", "à", "gauche", "."], "Allez tout droit , puis tournez à gauche .")
    ])
  ] });

D.add({ id: "a1-corps", lv: "A1", t: ["Der Körper und beim Arzt", "Le corps et chez le médecin"], s: ["Körperteile, Schmerzen, Krankheiten und der Besuch beim Arzt – die wichtigsten Sätze.", "Parties du corps, douleurs, maladies, visite chez le médecin."], k: "koerper corps tete bras jambe main pied ventre mal medecin malade fievre toux rhume pharmacie ordonnance carte vitale docteur douleur",
  b: [
    p("**Ziel dieses Kapitels:** Du nennst Körperteile, sagst, was wehtut, und kannst einen Arzttermin machen. Zuerst bekommt Oratio eine Erkältung."),
    D.story("Oratio est malade", [
      ["Lundi matin, Oratio se réveille avec **mal à la gorge**. Sa **tête** est lourde, son **nez** est bouché et il tousse. Il prend sa température : **trente-huit degrés**. « Je suis malade », dit-il à voix haute. Il appelle le cabinet du docteur Lambert : « Bonjour, je voudrais un **rendez-vous**. J'ai de la fièvre et mal à la gorge. » – « Pouvez-vous venir à onze heures ? » – « Oui, merci beaucoup. »", "Am Montagmorgen wacht Oratio mit **Halsschmerzen** auf. Sein **Kopf** ist schwer, die **Nase** ist zu, und er hustet. Er misst Fieber: **achtunddreißig Grad**. „Ich bin krank“, sagt er laut. Er ruft in der Praxis von Doktor Lambert an: „Guten Tag, ich möchte einen **Termin**. Ich habe Fieber und Halsschmerzen.“ – „Können Sie um elf Uhr kommen?“ – „Ja, vielen Dank.“"],
      ["Dans la salle d'attente, il y a deux autres patients. Oratio donne son **attestation de droits** à la secrétaire. Le médecin l'appelle : « Entrez, monsieur Koevi. Qu'est-ce qui ne va pas ? » – « J'ai **mal à la gorge** et je tousse. J'ai **chaud et froid**. » Le docteur regarde la gorge, écoute les poumons et dit : « Vous avez un **rhume**. Ce n'est pas grave. Buvez beaucoup de thé, reposez-vous trois jours. Voici une **ordonnance**. »", "Im Wartezimmer sitzen zwei andere Patienten. Oratio gibt der Sekretärin seine **Versicherungsbescheinigung**. Der Arzt ruft: „Kommen Sie herein, Herr Koevi. Was fehlt Ihnen?“ – „Ich habe **Halsschmerzen** und huste. Mir ist **heiß und kalt**.“ Der Arzt schaut in den Hals, hört die Lunge ab und sagt: „Sie haben eine **Erkältung**. Es ist nichts Schlimmes. Trinken Sie viel Tee, ruhen Sie sich drei Tage aus. Hier ist ein **Rezept**.“"],
      ["À la pharmacie (reconnaissable à la **croix verte**), le pharmacien prépare les médicaments. « Un comprimé **trois fois par jour**, après le repas. » À la maison, Odile frappe à la porte avec un bol de **soupe**. « Pour toi, mon grand. Repose-toi ! » – « Merci, Odile. » Le soir, Lina envoie un message : « Comment ça va ? » Il répond : « **Ça va mieux**, merci. » Il sourit et s'endort.", "In der Apotheke (erkennbar am **grünen Kreuz**) bereitet der Apotheker die Medikamente vor. „Eine Tablette **dreimal täglich**, nach dem Essen.“ Zu Hause klopft Odile mit einer Schüssel **Suppe** an die Tür. „Für dich, mein Großer. Ruh dich aus!“ – „Danke, Odile.“ Am Abend schickt Lina eine Nachricht: „Wie geht's?“ Er antwortet: „**Es geht mir besser**, danke.“ Er lächelt und schläft ein."]
    ], "→ Un bol de soupe d'Odile, un message de Lina : « Comment ça va ? »"),
    voc("Le corps", [
      ["la tête / le visage", "Kopf / Gesicht"], ["l'œil (les yeux) / l'oreille / le nez / la bouche", "Auge (Augen) / Ohr / Nase / Mund"], ["la gorge / l'épaule", "Hals (Rachen) / Schulter"], ["le bras / la main / le doigt", "Arm / Hand / Finger"],
      ["le ventre / le dos", "Bauch / Rücken"], ["la jambe / le genou / le pied", "Bein / Knie / Fuß"], ["le cœur / la peau", "Herz / Haut"], ["la dent (les dents)", "Zahn (Zähne)"]
    ]),
    voc("Être malade", [
      ["J'ai mal à la tête.", "Ich habe Kopfschmerzen."], ["J'ai mal au ventre / aux pieds.", "Ich habe Bauchschmerzen / Fußschmerzen."], ["J'ai de la fièvre / de la toux.", "Ich habe Fieber / Husten."], ["J'ai chaud / froid.", "Mir ist heiß / kalt."],
      ["Je suis malade / en bonne santé.", "Ich bin krank / gesund."], ["le rhume / la grippe", "Erkältung / Grippe"], ["le médecin / le docteur", "der Arzt"], ["le comprimé / l'ordonnance", "Tablette / Rezept"]
    ]),
    tb(["", "Satz", "Bedeutung"], [
      ["mal à + le", "J'ai mal **au** ventre.", "Ich habe Bauchschmerzen."],
      ["mal à + la", "J'ai mal **à la** tête.", "Ich habe Kopfschmerzen."],
      ["mal à + l'", "J'ai mal **à l'**oreille.", "Ohrenschmerzen."],
      ["mal à + les", "J'ai mal **aux** pieds.", "Fußschmerzen."]
    ], "Merke: *avoir mal à* + Körperteil mit Artikel (au / à la / à l' / aux)."),
    dlg("Chez le médecin", [
      ["Médecin", "Bonjour. Qu'est-ce qui ne va pas ?", "Guten Tag. Was fehlt Ihnen?"],
      ["Patient", "J'ai mal à la tête et je tousse.", "Ich habe Kopfschmerzen und huste."],
      ["Médecin", "Depuis quand ?", "Seit wann?"],
      ["Patient", "Depuis hier.", "Seit gestern."],
      ["Médecin", "Vous avez un rhume. Buvez beaucoup et reposez-vous.", "Sie haben eine Erkältung. Trinken Sie viel und ruhen Sie sich aus."],
      ["Patient", "Merci, docteur.", "Danke, Herr Doktor."]
    ]),
    D.krass([
      ["In Frankreich geht man zuerst zum **médecin généraliste** (Hausarzt), um ein **Rezept** oder eine **Überweisung** zu bekommen. Man bringt die **Carte Vitale** mit; man zahlt zunächst selbst (**ca. 30 €**) und bekommt einen Teil von der **Sécurité sociale** zurück.", "Médecin généraliste, carte Vitale, remboursement."],
      ["**Apotheken** erkennst du am **grünen Kreuz** (*croix verte*), das nachts leuchtet. Apotheker beraten auch bei kleinen Beschwerden – oft **ohne Termin**. *Une pharmacie de garde* hat nachts und sonntags geöffnet.", "Pharmacie : croix verte, pharmacie de garde."],
      ["**Notfall:** **15** (SAMU, Krankenwagen), **18** (Feuerwehr), **112** (europaweit). *Au secours !* heißt „Hilfe!“. Sag deinen **Namen**, **Ort** und **was passiert ist**.", "Urgences : 15, 18, 112."]
    ]),
    D.tief(["Vertiefung: avoir mal à und Ratschläge", "Approfondissement : avoir mal à et conseils"], [
      ["***avoir mal à* + Artikel:** *J'ai mal **à la** tête.* *J'ai mal **au** dos.* *J'ai mal **à l'**épaule.* *J'ai mal **aux** dents.* Mit Pronomen: *Ça me fait mal.*", "**avoir mal à** + au / à la / à l' / aux."],
      ["**Ratschläge:** *Buvez beaucoup.* (Imperativ) – *Vous devriez vous reposer.* – *Il faut rester au lit.* – *Prenez un comprimé après le repas.*", "**Conseils** : impératif, vous devriez, il faut."],
      ["**Seit wann?** *Depuis hier.* *Depuis trois jours.* *Depuis lundi.* **depuis** + Zeitpunkt oder Dauer (+ Präsens): *Je tousse **depuis** trois jours.*", "**depuis** + présent."],
      ["**Reflexive Verben:** *se reposer* (sich ausruhen), *se sentir* (sich fühlen), *se lever*. *Je me repose.* *Il se sent mal.* *Reposez-vous !*", "**Verbes pronominaux** : se reposer, se sentir."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio hat Fieber.", true, "Ja: 38 Grad."),
      tf("Der Arzt sagt, die Krankheit sei sehr schlimm.", false, "Falsch: nur ein **Rhume**."),
      tf("Odile bringt Oratio Suppe.", true, "Ja.")
    ]),
    xg("Körper und Gesundheit", "Corps et santé", [
      mc("Wie sagt man „Ich habe Kopfschmerzen“?", ["J'ai mal à la tête.", "J'ai la tête mal.", "Je suis tête mal.", "Mon tête fait mal."], 0, "avoir mal à la tête."),
      mc("Welche Zahl ruft man bei einem Notfall in Frankreich?", ["15 oder 112", "110", "144", "999"], 0, "SAMU 15 / 112."),
      mc("*Ça va mieux* bedeutet …", ["Es geht mir besser.", "Es geht mir schlechter.", "Ich habe Hunger.", "Ich bin müde."], 0, "besser."),
      mc("Woran erkennt man eine Apotheke?", ["grünes Kreuz", "rotes Dreieck", "blauer Kreis", "gelber Stern"], 0, "croix verte."),
      gap("J'ai mal ___ ventre. (Bauch, au/à la)", "au", "mal au ventre."),
      gap("J'ai mal ___ tête. (Kopf)", "à la", "à la tête."),
      gap("J'ai mal ___ pieds. (Füße)", "aux", "aux pieds."),
      gap("Je tousse ___ hier. (seit)", "depuis", "depuis hier."),
      ord(["J'ai", "mal", "à", "la", "tête", "."], "J'ai mal à la tête ."),
      mat([["la tête", "Kopf"], ["la main", "Hand"], ["le pied", "Fuß"], ["le dos", "Rücken"], ["la dent", "Zahn"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("Welcher Satz ist richtig?", ["J'ai mal aux dents.", "J'ai mal à les dents.", "J'ai mal des dents.", "J'ai mal dents."], 0, "à + les = aux."),
      mc("Was heißt *Reposez-vous !* ?", ["Ruhen Sie sich aus!", "Stehen Sie auf!", "Laufen Sie!", "Kommen Sie!"], 0, "se reposer."),
      mc("Wo kauft man Medikamente?", ["à la pharmacie", "à la boulangerie", "à la librairie", "à la poste"], 0, "pharmacie."),
      gn("Il ___ sent mal. (sich)", "se", "il se sent mal."),
      gn("Je suis malade ___ trois jours. (seit)", "depuis", "depuis trois jours."),
      ord(["Vous", "devriez", "vous", "reposer", "."], "Vous devriez vous reposer .")
    ])
  ] });

D.add({ id: "a1-vetements", lv: "A1", t: ["Kleidung, Farben und Wetter", "Vêtements, couleurs et météo"], s: ["Was man anzieht, Farben, Größen, im Kleidergeschäft – und das Wetter in Paris.", "Ce qu'on porte, couleurs, tailles, au magasin et la météo à Paris."], k: "kleidung vetements couleurs meteo manteau veste pantalon chaussures taille essayer froid chaud pluie soleil neige hiver paris",
  b: [
    p("**Ziel dieses Kapitels:** Du kaufst Kleidung, nennst Farben und Größen und sprichst über das Wetter. Zuerst wird es kalt in Paris."),
    D.story("Un manteau pour l'hiver", [
      ["Début décembre, il fait soudain froid à Paris. Le matin, Oratio voit du **brouillard** sur le boulevard de Belleville. Le thermomètre indique **trois degrés**. « Il me faut un manteau, dit-il, un vrai. » Lina propose : « Samedi, on va aux **Halles**. Je connais un bon magasin. » Il regarde dans son armoire : un pull, deux pantalons, des chemises et une vieille veste.", "Anfang Dezember wird es in Paris plötzlich kalt. Morgens sieht Oratio **Nebel** über dem Boulevard de Belleville. Das Thermometer zeigt **drei Grad**. „Ich brauche einen Mantel“, sagt er, „einen richtigen.“ Lina schlägt vor: „Am Samstag gehen wir zu den **Halles**. Ich kenne ein gutes Geschäft.“ Er schaut in den Schrank: einen Pullover, zwei Hosen, Hemden und eine alte Jacke."],
      ["Dans le magasin, la vendeuse demande : « Je peux vous aider ? » – « Je cherche un **manteau d'hiver**, **bleu foncé** ou **noir**, **taille M**. » Elle apporte un manteau bleu et un gris. Oratio essaie le bleu. « Il vous va bien ? » – « Il est un peu **trop grand**. » Elle donne la taille S. Il est parfait et chaud. « Il coûte combien ? » – « **Cent quatre-vingt-dix euros**, en promotion cent cinquante. » Lina dit : « Si tu le portes tous les hivers, il n'est pas cher. »", "Im Geschäft fragt die Verkäuferin: „Kann ich helfen?“ – „Ich suche einen **Wintermantel**, **dunkelblau** oder **schwarz**, **Größe M**.“ Sie bringt einen blauen und einen grauen Mantel. Oratio probiert den blauen an. „Passt er Ihnen?“ – „Er ist ein bisschen **zu groß**.“ Sie gibt Größe S. Er ist perfekt und warm. „Was kostet er?“ – „**Hundertneunzig Euro**, im Angebot hundertfünfzig.“ Lina sagt: „Wenn du ihn jeden Winter trägst, ist er nicht teuer.“"],
      ["Il l'achète et paie par carte. Dehors, il neige pour la première fois cette année : de gros flocons légers tombent sur la rue. Lina lève les mains : « Tu vois ? Timing parfait ! » Oratio rit, met son nouveau manteau et remonte la fermeture éclair jusqu'au menton. « Je me sens comme un alpiniste. » – « Tu as l'air d'un Parisien, dit Lina. Et maintenant, un **vin chaud**. »", "Er kauft ihn und zahlt mit Karte. Draußen schneit es zum ersten Mal in diesem Jahr: große leichte Flocken fallen auf die Straße. Lina hebt die Hände: „Siehst du? Perfektes Timing!“ Oratio lacht, zieht den neuen Mantel an und schließt den Reißverschluss bis zum Kinn. „Ich fühle mich wie ein Bergsteiger.“ – „Du siehst aus wie ein Pariser“, sagt Lina. „Und jetzt einen **Glühwein**.“"]
    ], "→ Un manteau neuf fermé jusqu'au menton, un vin chaud – et Lina qui dit qu'il a l'air d'un Parisien."),
    voc("Les vêtements", [
      ["le manteau / la veste", "Mantel / Jacke"], ["le pull / la chemise / le t-shirt", "Pullover / Hemd / T-Shirt"], ["le pantalon / le jean", "Hose / Jeans"], ["la robe / la jupe", "Kleid / Rock"],
      ["les chaussures / les bottes", "Schuhe / Stiefel"], ["les chaussettes / le bonnet / l'écharpe", "Socken / Mütze / Schal"], ["les gants", "Handschuhe"], ["essayer / mettre", "anprobieren / anziehen"],
      ["aller bien / plaire", "passen / gefallen"], ["la taille / trop grand / trop petit", "Größe / zu groß / zu klein"]
    ]),
    voc("Couleurs et météo", [
      ["rouge / bleu / vert / jaune", "rot / blau / grün / gelb"], ["noir / blanc / gris / marron", "schwarz / weiß / grau / braun"], ["clair / foncé", "hell / dunkel"], ["Il y a du soleil.", "Die Sonne scheint."],
      ["Il pleut. / Il neige.", "Es regnet. / Es schneit."], ["Il fait froid / chaud / frais.", "Es ist kalt / warm / kühl."], ["Il y a du vent / du brouillard.", "Es ist windig / neblig."], ["Quel temps fait-il ?", "Wie ist das Wetter?"],
      ["Il fait combien de degrés ?", "Wie viel Grad sind es?"], ["l'orage / la température", "Gewitter / Temperatur"]
    ]),
    tb(["Saison", "Wetter in Paris"], [
      ["le printemps (mars–mai)", "mild, oft Regen"],
      ["l'été (juin–août)", "warm bis heiß, Gewitter"],
      ["l'automne (septembre–novembre)", "bunte Blätter, Nebel, kühl"],
      ["l'hiver (décembre–février)", "kalt, wenig Schnee, oft grau"]
    ], "Typisch Paris: Im Winter ist der Himmel oft grau. Schnee ist selten."),
    dlg("Au magasin de vêtements", [
      ["Vendeuse", "Je peux vous aider ?", "Kann ich Ihnen helfen?"],
      ["Oratio", "Je cherche un manteau en taille M.", "Ich suche einen Mantel in Größe M."],
      ["Vendeuse", "Quelle couleur voulez-vous ?", "Welche Farbe möchten Sie?"],
      ["Oratio", "Bleu foncé, s'il vous plaît. Je peux l'essayer ?", "Dunkelblau, bitte. Kann ich ihn anprobieren?"],
      ["Vendeuse", "Bien sûr. La cabine est là-bas.", "Natürlich. Die Umkleide ist dort."],
      ["Oratio", "Il me va bien. Je le prends.", "Er passt gut. Ich nehme ihn."]
    ]),
    D.krass([
      ["**Zwiebelprinzip:** Franzosen und Pariser ziehen sich in **Schichten** an. Drinnen ist es oft sehr warm, draußen kalt. Mit einem **Schal** (*une écharpe*) wirkt man sofort „parisienne/parisien“.", "On s'habille en couches ; *une écharpe*."],
      ["**Größen:** Französische und deutsche Größen sind **nicht gleich**: Deine deutsche 38 ist in Frankreich meist **40**. Immer **anprobieren** (*essayer*)! Schuhe: *la pointure* (z. B. 43) ist gleich wie in Deutschland.", "Tailles : DE 38 = FR 40."],
      ["**Les soldes:** Zweimal im Jahr (**Januar** und **Juni/Juli**) sind Preise stark reduziert (bis -70 %). Dann sind die Geschäfte voll. Rückgabe ist nicht automatisch erlaubt – frag: *« Je peux l'échanger ? »* (umtauschen).", "Soldes : janvier et été ; échanger."]
    ]),
    D.tief(["Vertiefung: Adjektive, Farben und Vergleiche", "Approfondissement : adjectifs, couleurs et comparaisons"], [
      ["**Adjektive stehen meist nach dem Nomen:** *un manteau **bleu***, *une jupe **rouge***, *des chaussures **noires***. Mit -e für feminin, -s für Plural. Farben von Dingen (*marron, orange*) bleiben oft gleich.", "**Place** : après le nom ; accord."],
      ["**Vergleich:** *plus … que* (mehr), *moins … que* (weniger), *aussi … que* (so … wie): *Ce manteau est **plus** chaud **que** la veste.* *Il est **aussi** grand **que** moi.*", "**Comparaison** : plus, moins, aussi … que."],
      ["**Wetter:** *Il pleut.* *Il neige.* *Il fait froid.* *Il y a du soleil.* Das **il** ist unpersönlich; mit *faire* oder *il y a*: *Il fait beau.*", "**Météo** : il pleut, il fait froid, il y a du soleil."],
      ["**Preis fragen und absagen:** *Il coûte combien ?* *C'est trop cher.* *Vous l'avez en bleu ?* *Je le prends.* *Je vais réfléchir.*", "**Prix** : C'est trop cher ; Je le prends."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio kauft einen Wintermantel.", true, "Ja."),
      tf("Der Mantel kostet im Angebot 190 Euro.", false, "Falsch: im Angebot **150 Euro**."),
      tf("Es schneit zum ersten Mal in diesem Jahr.", true, "Ja.")
    ]),
    xg("Kleidung und Wetter", "Vêtements et météo", [
      mc("Wie fragt man nach der Größe?", ["Vous l'avez en taille M ?", "Quelle heure est-il ?", "Où habitez-vous ?", "Qu'est-ce que vous mangez ?"], 0, "taille M."),
      mc("*Il pleut* bedeutet …", ["Es regnet.", "Es schneit.", "Die Sonne scheint.", "Es ist heiß."], 0, "pleuvoir."),
      mc("Welche Farbe: *noir* ?", ["schwarz", "weiß", "rot", "gelb"], 0, "schwarz."),
      mc("Wo probiert man Kleidung an?", ["à la cabine d'essayage", "à la caisse", "à la sortie", "à la pharmacie"], 0, "cabine."),
      gap("un manteau ___ (blau)", "bleu", "bleu."),
      gap("une jupe ___ (rot, feminin)", "rouge", "rouge."),
      gap("Il ___ froid en hiver. (es ist)", "fait", "il fait froid."),
      gap("Ce manteau est ___ chaud que la veste. (wärmer)", "plus", "plus … que."),
      ord(["Je", "cherche", "un", "manteau", "en", "taille", "M", "."], "Je cherche un manteau en taille M ."),
      mat([["l'hiver", "Winter"], ["l'été", "Sommer"], ["le manteau", "Mantel"], ["les chaussures", "Schuhe"], ["le soleil", "Sonne"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("Welcher Satz ist richtig?", ["Des chaussures noires.", "Des chaussures noir.", "Des noires chaussure.", "Des chaussure noires."], 0, "Plural: noires."),
      mc("Wann gibt es in Frankreich *les soldes* ?", ["Januar und Sommer", "nur im Dezember", "nie", "jeden Tag"], 0, "Zweimal im Jahr."),
      mc("Was heißt *C'est trop cher* ?", ["Das ist zu teuer.", "Das ist zu groß.", "Das ist zu klein.", "Das ist zu schön."], 0, "trop cher."),
      gn("Il est ___ grand que moi. (so … wie)", "aussi", "aussi … que."),
      gap("Je ___ prends. (den Mantel)", "le", "Je le prends."),
      ord(["Il", "fait", "beau", "aujourd'hui", "."], "Il fait beau aujourd'hui .")
    ])
  ] });

D.add({ id: "a1-telephone", lv: "A1", t: ["Telefon, Nachrichten und Formulare", "Téléphone, messages et formulaires"], s: ["Anrufen, Termine machen, eine Nachricht schreiben und ein Formular ausfüllen.", "Téléphoner, prendre rendez-vous, écrire un message et remplir un formulaire."], k: "telefon telephone rendez-vous message formulaire nom prenom adresse date naissance signature epeler allo mairie",
  b: [
    p("**Ziel dieses Kapitels:** Du telefonierst, machst einen Termin, schreibst eine kurze Nachricht und füllst ein Formular aus. Zuerst ruft Oratio bei der Mairie an."),
    D.story("Un appel et un formulaire", [
      ["Oratio veut prendre **rendez-vous** à la **mairie du vingtième arrondissement** pour une démarche administrative. Il compose le numéro. « **Mairie du 20e**, bonjour. » – « Bonjour, ici **Oratio Koevi**. Je voudrais prendre rendez-vous. » – « Pouvez-vous **épeler** votre nom, s'il vous plaît ? » – « K-O-E-V-I. » – « Merci. Quel jour vous convient ? » – « Mardi ou mercredi matin. » – « Mardi à **neuf heures trente** ? » – « Oui, parfait. Merci beaucoup ! »", "Oratio möchte im **Rathaus des zwanzigsten Arrondissements** einen **Termin** machen, für einen Behördengang. Er wählt die Nummer. „**Mairie du 20e**, guten Tag.“ – „Guten Tag, hier ist **Oratio Koevi**. Ich möchte einen Termin vereinbaren.“ – „Können Sie Ihren Namen bitte **buchstabieren**?“ – „K-O-E-V-I.“ – „Danke. Welcher Tag passt Ihnen?“ – „Dienstag oder Mittwochvormittag.“ – „Dienstag um **neun Uhr dreißig**?“ – „Ja, perfekt. Vielen Dank!“"],
      ["Mardi matin, il attend dans le hall. L'employée lui donne un **formulaire** : « Remplissez ceci, s'il vous plaît : **nom**, **prénom**, **date de naissance**, **adresse**, **numéro de téléphone**. » Oratio écrit en **majuscules** : KOEVI, Oratio, né le 06/11/1992, adresse : Paris 20e. En bas, il doit **signer**. L'employée vérifie : « Tout est en ordre. C'était rapide. Au revoir, monsieur ! »", "Am Dienstagmorgen wartet er in der Halle. Die Angestellte gibt ihm ein **Formular**: „Füllen Sie das bitte aus: **Name**, **Vorname**, **Geburtsdatum**, **Adresse**, **Telefonnummer**.“ Oratio schreibt in **Großbuchstaben**: KOEVI, Oratio, geboren am 06.11.1992, Adresse: Paris 20e. Unten muss er **unterschreiben**. Die Angestellte prüft: „Alles in Ordnung. Das war schnell. Auf Wiedersehen, mein Herr!“"],
      ["Dans la rue, il écrit un **message** à Lina : « Salut Lina, j'ai tout réglé ! 😊 » Elle répond tout de suite : « Super ! On boit quelque chose ce soir ? » – « Avec plaisir, à **dix-neuf heures** au café ? » – « Oui, à tout à l'heure ! » Il range son téléphone et se rend compte : il a eu une conversation administrative entière **sans peur**. Il y a trois mois, il n'aurait pas osé.", "Auf der Straße schreibt er Lina eine **Nachricht**: „Hallo Lina, ich habe alles erledigt! 😊“ Sie antwortet sofort: „Super! Wollen wir heute Abend etwas trinken?“ – „Gern, um **neunzehn Uhr** im Café?“ – „Ja, bis später!“ Er steckt das Handy ein und merkt: Er hat ein ganzes Amtsgespräch **ohne Angst** geführt. Vor drei Monaten hätte er sich das nicht getraut."]
    ], "→ Une conversation administrative entière sans peur – et un rendez-vous à dix-neuf heures au café."),
    voc("Au téléphone", [
      ["appeler / téléphoner", "anrufen / telefonieren"], ["le numéro / l'indicatif", "Nummer / Vorwahl"], ["Allô, ici …", "Hallo, hier ist …"], ["Je voudrais parler à …", "Ich möchte … sprechen."],
      ["Un instant, s'il vous plaît.", "Einen Moment, bitte."], ["Vous pouvez répéter ?", "Können Sie das wiederholen?"], ["Parlez plus lentement, s'il vous plaît.", "Sprechen Sie bitte langsamer."], ["épeler", "buchstabieren"],
      ["la messagerie / le message", "Mailbox / Nachricht"], ["le portable", "Handy"]
    ]),
    voc("Le formulaire", [
      ["le nom / le prénom", "Name / Vorname"], ["la date de naissance / le lieu de naissance", "Geburtsdatum / Geburtsort"], ["l'adresse / le code postal", "Adresse / Postleitzahl"], ["le numéro de téléphone / l'e-mail", "Telefonnummer / E-Mail"],
      ["la nationalité", "Staatsangehörigkeit"], ["la signature / signer", "Unterschrift / unterschreiben"], ["la date / le lieu", "Datum / Ort"], ["marié(e) / célibataire", "verheiratet / ledig"],
      ["remplir / cocher", "ausfüllen / ankreuzen"], ["en majuscules", "in Großbuchstaben"]
    ]),
    tb(["Situation", "Satz"], [
      ["Anruf beginnen", "Bonjour, ici Koevi. Je voudrais parler à Madame Dupont."],
      ["Termin", "Je voudrais prendre rendez-vous. Mardi à dix heures, ça va ?"],
      ["Nicht verstehen", "Vous pouvez répéter ? Plus lentement, s'il vous plaît."],
      ["Nachricht", "Salut Tom, j'arrive à 19 heures. À tout à l'heure !"],
      ["Absage", "Je suis désolé, je ne peux pas venir."],
      ["Ende", "Merci beaucoup. Au revoir !"]
    ]),
    dlg("Au téléphone", [
      ["Oratio", "Bonjour, ici Oratio Koevi. Je voudrais parler à Madame Dupont.", "Guten Tag, hier ist Oratio Koevi. Ich möchte Frau Dupont sprechen."],
      ["Secrétaire", "Un instant, s'il vous plaît. … Je suis désolée, elle est en réunion.", "Einen Moment. … Es tut mir leid, sie ist in einer Besprechung."],
      ["Oratio", "Je peux laisser un message ?", "Kann ich eine Nachricht hinterlassen?"],
      ["Secrétaire", "Bien sûr. Quel est votre numéro ?", "Natürlich. Wie ist Ihre Nummer?"],
      ["Oratio", "Zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit.", "Null sechs, zwölf, vierunddreißig, sechsundfünfzig, achtundsiebzig."],
      ["Secrétaire", "Merci. Elle vous rappellera. Au revoir !", "Danke. Sie ruft zurück. Auf Wiederhören!"]
    ]),
    D.krass([
      ["**Am Telefon** meldet man sich mit **Namen** oder Firma: *« Allô ? »* sagt man vor allem privat. Im Berufsleben: *« Mairie du 20e, bonjour. »* Zum Abschied: *« Au revoir »* oder *« Bonne journée ! »*", "Au téléphone : nom ou institution ; Bonne journée."],
      ["**Französische Telefonnummern** werden in **Zweiergruppen** gesprochen: *06 12 34 56 78* = *zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit*. Das ist am Anfang schwer – übe mit deiner eigenen Nummer!", "Numéros en groupes de deux chiffres."],
      ["**Formulare:** In Frankreich schreibt man das **Datum** als **Tag/Monat/Jahr** (*06/11/1992*). Mit **blauem oder schwarzem Stift**, oft **in Großbuchstaben**. **Unterschrift** nicht vergessen: *Signature*. Viele Amtsvorgänge laufen online (*service-public.fr*).", "Date jj/mm/aaaa ; majuscules ; signature."]
    ]),
    D.tief(["Vertiefung: Höflichkeit, Datum und Uhrzeit", "Approfondissement : politesse, date et heure"], [
      ["**Höfliche Bitten:** *Je voudrais prendre rendez-vous.* *Vous pouvez répéter ?* *Pourriez-vous parler plus lentement ?* *Je peux vous déranger un instant ?*", "**Politesse** : je voudrais, pourriez-vous."],
      ["**Termin:** *Mardi à neuf heures trente.* *De dix heures à midi.* *À partir de lundi.* *Dans deux semaines.* Wochentag **ohne Präposition**: *Mardi.* (am Dienstag) – Uhrzeit mit **à**.", "**mardi** (sans prép.), **à** + heure."],
      ["**Datum:** *le six novembre*, *le premier mai* (nur der Erste: *premier*), *le trois octobre*. *Mon anniversaire, c'est le 6 novembre.* Monate werden **klein** geschrieben.", "**Date** : le six novembre ; le premier."],
      ["**Nachrichten:** *Salut Tom,* (Freund) / *Bonjour Madame Dupont,* (formell) → Text → *À bientôt !* / *Cordialement,* → Name. **tu** unter Freunden, **vous** im Amt.", "**Messages** : Salut / Bonjour ; À bientôt / Cordialement."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio hat einen Termin am Dienstag um 9.30 Uhr.", true, "Ja."),
      tf("Ein Formular braucht keine Unterschrift.", false, "Falsch: Man muss **signer**."),
      tf("Oratio schreibt Lina eine Nachricht.", true, "Ja.")
    ]),
    xg("Telefon und Formular", "Téléphone et formulaire", [
      mc("Wie meldet man sich im Beruf am Telefon?", ["Mit Namen oder Institution", "Mit „Wer ist da?“", "Mit „Was?“", "Gar nicht"], 0, "Namen."),
      mc("Was heißt *épeler* ?", ["buchstabieren", "schreiben", "lesen", "singen"], 0, "épeler."),
      mc("Wie schreibt man das Datum in Frankreich?", ["06/11/1992", "1992/11/06", "11/06/92", "nur Jahr"], 0, "jj/mm/aaaa."),
      mc("Was steht in einem Formular?", ["Nom, prénom, adresse", "Ordonnance", "Menu", "Météo"], 0, "persönliche Daten."),
      gap("Je ___ prendre rendez-vous. (ich möchte)", "voudrais", "je voudrais."),
      gap("Mardi ___ neuf heures. (um)", "à", "à neuf heures."),
      gap("Vous pouvez ___ ? (wiederholen)", "répéter", "répéter."),
      gap("Mon anniversaire, c'est le ___ novembre. (6)", "six", "le six novembre."),
      ord(["Vous", "pouvez", "répéter", ",", "s'il", "vous", "plaît", "?"], "Vous pouvez répéter , s'il vous plaît ?"),
      mat([["le prénom", "Vorname"], ["la signature", "Unterschrift"], ["épeler", "buchstabieren"], ["le message", "Nachricht"], ["le portable", "Handy"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("Welcher Satz ist höflich?", ["Pourriez-vous parler plus lentement ?", "Parle lentement !", "Lentement !", "Quoi ?"], 0, "Pourriez-vous …"),
      mc("Wie spricht man *06 12 34 56 78* ?", ["in Zweiergruppen", "Ziffer für Ziffer", "als eine Zahl", "gar nicht"], 0, "Zweiergruppen."),
      mc("Wie sagt man den ersten Mai?", ["le premier mai", "le un mai", "le une mai", "le mai premier"], 0, "premier."),
      gn("Salut Tom, j'arrive ___ 19 heures. (um)", "à", "à 19 heures."),
      gn("Je voudrais parler ___ Madame Dupont. (mit)", "à", "parler à."),
      ord(["Je", "voudrais", "prendre", "rendez-vous", "mardi", "."], "Je voudrais prendre rendez-vous mardi .")
    ])
  ] });

D.add({ id: "a1-einkaufen", lv: "A1", t: ["Einkaufen, Preise und Geld", "Faire les courses et les prix"], s: ["Preise nennen, combien, ce / cet / cette, im Geschäft.", "Demander le prix, démonstratifs."], k: "einkaufen preise geld euro combien ca coute ce cet cette ces demonstrativ geschaeft magasin acheter prix",
  b: [
    D.story("Au marché de Belleville", [
      ["Le vendredi avant Noël, Oratio et Lina vont au marché du boulevard de Belleville. Il y a des centaines de stands : fruits, légumes, poissons, fromages, vêtements, épices. La foule est dense, les marchands crient : « **Trois euros** le kilo ! Les belles tomates ! Qui en veut ? » Oratio sourit : il comprend presque tout.", "Am Freitag vor Weihnachten gehen Oratio und Lina zum Markt am Boulevard de Belleville. Es gibt Hunderte von Ständen: Obst, Gemüse, Fisch, Käse, Kleidung, Gewürze. Die Menge ist dicht, die Händler rufen: „Drei Euro das Kilo! Schöne Tomaten! Wer will welche?“ Oratio lächelt: Er versteht fast alles."],
      ["« **Combien** coûtent les clémentines ? » – « **Deux euros cinquante** le kilo. » – « Je prends **un kilo**, s'il vous plaît. » – « Voilà, un kilo. Et avec ça ? » – « **Cinq cents grammes** de champignons et **une douzaine** d'œufs. » Le marchand pèse tout et donne le prix : « **Neuf euros vingt**. » Oratio paie avec un billet de dix. « Et **la monnaie** ! »", "„Wie viel kosten die Clementinen?“ – „Zwei Euro fünfzig das Kilo.“ – „Ich nehme ein Kilo, bitte.“ – „Bitte, ein Kilo. Und sonst?“ – „Fünfhundert Gramm Champignons und ein Dutzend Eier.“ Der Händler wiegt alles ab und nennt den Preis: „Neun Euro zwanzig.“ Oratio zahlt mit einem Zehner. „Und das Wechselgeld!“"],
      ["« **C'est trop cher** ! », dit Lina devant un stand de foie gras. « Mon salaire d'institutrice, ce n'est pas pour ça. » Un peu plus loin, ils trouvent une petite boîte en bois peinte, à **douze euros** : « Pour Odile », dit Oratio. « Pour mettre ses cartes postales. » – « C'est joli. » – « **Je la prends**. Et le papier cadeau, **c'est combien** ? » – « Gratuit », répond la marchande.", "„Das ist zu teuer!“, sagt Lina vor einem Stand mit Gänseleber. „Dafür reicht mein Lehrerinnengehalt nicht.“ Etwas weiter finden sie eine kleine bemalte Holzkiste für zwölf Euro: „Für Odile“, sagt Oratio. „Für ihre Postkarten.“ – „Die ist hübsch.“ – „Die nehme ich. Und das Geschenkpapier, wie viel kostet das?“ – „Gratis“, antwortet die Händlerin."],
      ["Ils rentrent avec trois sacs lourds. Au café, Odile les attend, assise au comptoir, sans tablier. Elle a une enveloppe devant elle, la même que le jour des photos. Cette fois, elle est ouverte. « Asseyez-vous, les enfants », dit-elle. « Je dois vous dire quelque chose, avant le grand repas. » Sa voix est calme, mais Oratio voit ses mains trembler.", "Sie kommen mit drei schweren Taschen zurück. Im Café wartet Odile an der Theke, ohne Schürze. Vor ihr liegt ein Umschlag, derselbe wie am Tag der Fotos. Diesmal ist er geöffnet. „Setzt euch, Kinder“, sagt sie. „Ich muss euch etwas sagen, vor dem großen Essen.“ Ihre Stimme ist ruhig, aber Oratio sieht, wie ihre Hände zittern."],
      ["« Madame Vidal, la propriétaire de l'immeuble, est très malade. Ses enfants veulent vendre l'immeuble. Mon **bail** finit en septembre, et je ne sais pas si on va le renouveler. » Il y a un grand silence. Lina prend la main de sa grand-mère. Oratio regarde les lumières de Noël, si belles et si fragiles. « On va trouver une solution », dit-il. Il ne sait pas encore comment, mais il le dit avec toute sa force.", "„Madame Vidal, die Besitzerin des Hauses, ist sehr krank. Ihre Kinder wollen das Mietshaus verkaufen. Mein Mietvertrag läuft im September aus, und ich weiß nicht, ob man ihn verlängert.“ Es herrscht großes Schweigen. Lina nimmt die Hand ihrer Großmutter. Oratio schaut auf die Weihnachtslichter, so schön und so zerbrechlich. „Wir werden eine Lösung finden“, sagt er. Er weiß noch nicht wie, aber er sagt es mit aller Kraft."]
    ], "→ Fin de l'Étape A1. Un grand silence, les lumières de Noël – et une promesse sans plan : « On va trouver une solution »."),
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
      ["Client", "Une baguette et deux croissants, s'il vous plaît.", "Eine Baguette und zwei Croissants, bitte."],
      ["Vendeuse", "Voilà. Ça fait trois euros dix.", "Bitte sehr. Das macht 3,10 €."],
      ["Client", "Voici cinq euros.", "Hier sind fünf Euro."],
      ["Vendeuse", "Et voilà votre monnaie. Bonne journée !", "Und hier Ihr Wechselgeld. Schönen Tag!"]
    ]),
    D.krass([
      ["**Belleville** ist ein bunter Stadtteil im Osten von Paris mit Menschen aus aller Welt. Der Markt am Boulevard de Belleville findet **dienstags und freitags** statt und ist oft günstiger als Märkte im Zentrum.", "*Belleville* : quartier populaire, marché mardi et vendredi."],
      ["**Frankreich hat ein Brot-Ritual:** Viele kaufen jeden Tag frisches Brot – *une baguette* kostet in der Regel zwischen **1 und 1,50 €**. *Une baguette tradition* wird nach einem gesetzlich festgelegten Rezept ohne Zusatzstoffe gebacken.", "*la baguette* : achat quotidien."],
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
      tf("Les clémentines coûtent deux euros cinquante le kilo.", true, "Deux euros cinquante."),
      tf("Oratio achète une boîte en bois pour Odile.", true, "Pour ses cartes postales."),
      tf("Le bail du café finit en juin.", false, "Er endet im September.")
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
