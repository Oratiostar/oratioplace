// Französischkurs A1 – Teil 2 (Lektionen 8–15).
(function(){
var D = FZ, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, gn = D.gn, gc = D.gc;

D.add({ id: "a1-adjektive", lv: "A1", t: ["Adjektive: Stellung und Angleichung", "Les adjectifs"], s: ["Feminin und Plural, Stellung vor/nach dem Nomen, Farben, Steigerung.", "Accord, place, couleurs, comparatif."], k: "adjektive adjectif farben couleurs feminin plural stellung beau nouveau vieux comparatif plus que",
  b: [
    D.story("Un café en pleine forme", [
      ["Chez Odile, **le café** est **grand** et **chaud**. Il y a **de vieux** murs avec **de belles** photos, **une longue** table au fond et **une petite** terrasse **ronde**. Les chaises sont **rouges** et **jaunes**, et le comptoir en zinc est **brillant** comme un miroir.", "Chez Odile ist das Café groß und warm. Es gibt alte Wände mit schönen Fotos, einen langen Tisch hinten und eine kleine, runde Terrasse. Die Stühle sind rot und gelb, und die Zinktheke glänzt wie ein Spiegel."],
      ["Odile est **petite** et **mince**. Elle a **de beaux** yeux **verts**, **des cheveux blancs** et **une voix douce**. Elle est **gentille** avec tout le monde, mais aussi **têtue** : si elle dit non, c'est non. « Une patronne **gentille**, mais **sévère**, dit Samir. Comme une **bonne** maman. »", "Odile ist klein und schmal. Sie hat schöne grüne Augen, weiße Haare und eine sanfte Stimme. Sie ist zu allen nett, aber auch stur: Wenn sie nein sagt, ist es nein. „Eine nette, aber strenge Chefin“, sagt Samir. „Wie eine gute Mama.“"],
      ["Lina est **grande** et **brune**, avec des cheveux **longs** et un sourire **franc**. Elle porte souvent **une écharpe rouge** et **un gros** pull **vert**. Elle est **patiente** avec les enfants à l'école, mais elle est un peu **impatiente** quand elle attend le métro. « Je suis **sportive**, **curieuse** et **bavarde** », dit-elle. « Et toi ? »", "Lina ist groß und brünett, hat lange Haare und ein offenes Lächeln. Sie trägt oft einen roten Schal und einen dicken grünen Pullover. Sie ist geduldig mit den Kindern in der Schule, aber ein bisschen ungeduldig, wenn sie auf die Metro wartet. „Ich bin sportlich, neugierig und redselig“, sagt sie. „Und du?“"],
      ["« Moi ? Je suis **calme**, **un peu timide** et **très curieux** aussi. » – « **Timide**, toi ? Tu parles à tout le monde ! » – « Seulement quand je comprends », répond Oratio. Lina rit. Elle trouve qu'il est **sympathique**, **drôle** et **doux**, mais elle ne le dit pas encore.", "„Ich? Ich bin ruhig, ein bisschen schüchtern und auch sehr neugierig.“ – „Schüchtern, du? Du sprichst mit allen!“ – „Nur, wenn ich es verstehe“, antwortet Oratio. Lina lacht. Sie findet ihn sympathisch, lustig und sanft, aber sie sagt es noch nicht."],
      ["À la fin de la journée, Oratio décrit le café à Hugo par message : « C'est **un vieux** café **parisien**, avec **une bonne** patronne, **une belle** terrasse et **une serveuse** … non, **un serveur** **très drôle**. » Hugo répond : « Et la petite-fille ? » Oratio ne répond pas, mais il sourit à son téléphone.", "Am Ende des Tages beschreibt Oratio Hugo das Café per Nachricht: „Es ist ein altes Pariser Café mit einer guten Chefin, einer schönen Terrasse und einer Kellnerin … nein, einem sehr lustigen Kellner.“ Hugo antwortet: „Und die Enkelin?“ Oratio antwortet nicht, aber er lächelt sein Telefon an."]
    ], "→ Oratio veut parler plus vite : il décide d'étudier le français tous les jours."),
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
      ["Im Französischen steht das Adjektiv **meistens hinter dem Nomen**: *une lampe ancienne*, *un livre intéressant*. Nur wenige kurze Adjektive stehen davor – **BAGS**: **B**eauté, **A**ge, **G**randeur, **S**ituation (*beau, vieux, grand, petit, bon, mauvais, jeune, nouveau*).", "Le plus souvent après le nom ; avant : **BAGS**."],
      ["**Bedeutung ändert sich** je nach Stellung: *un grand homme* (ein großer, bedeutender Mann) – *un homme grand* (ein großer Mann, körperlich); *mon ancien professeur* (früher) – *un livre ancien* (alt).", "La place change le sens : *un grand homme* / *un homme grand*."],
      ["**beau, nouveau, vieux** haben eine Sonderform vor Vokal: *un bel homme, un nouvel ami, un vieil arbre*. Man hört sie, weil sie wie die weibliche Form klingen.", "*bel, nouvel, vieil* devant voyelle."]
    ]),
    D.tief(["Vertiefung: Angleichung der Adjektive", "Approfondissement : l'accord des adjectifs"], [
      ["**Weiblich:** meist **+ e**: *petit → petite, grand → grande*. Endet es schon auf -e, bleibt es: *rouge*. Aussprache-Gewinn: *petit [peti] – petite [petit]* – das t wird hörbar!", "Féminin : **+ e**."],
      ["**Besondere Formen:** *-eux → -euse* (heureux → heureuse), *-if → -ive* (actif → active), *-er → -ère* (cher → chère), *-on → -onne* (bon → bonne), *beau → belle, vieux → vieille, nouveau → nouvelle*.", "Féminins spéciaux : *-eux/-euse*, *-if/-ive*…"],
      ["**Plural:** meist **+ s**: *des lampes anciennes*. *-al → -aux* (*spécial → spéciaux*), *-eau → -eaux* (*beau → beaux*).", "Pluriel : **+ s** ; *-al → -aux*."],
      ["**Farben:** *rouge, bleu, vert, jaune, noir, blanc, gris, brun*. Farbadjektive aus Nomen bleiben unveränderlich: *orange, marron* (*des yeux marron*).", "**Couleurs** : *orange, marron* invariables."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Le café a une longue table au fond.", true, "Une longue table."),
      tf("Odile est grande et brune.", false, "Sie ist klein (petite) und hat weiße Haare."),
      tf("Oratio trouve Lina sympathique.", true, "Er findet sie nett – aber sagt es nicht.")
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
      gn("une lampe ___ (neu, weiblich)", "nouvelle", "nouveau → nouvelle."),
      gn("un ___ homme (schön, vor Vokal)", "bel", "bel homme."),
      gn("des filles ___ (glücklich, Plural weiblich)", "heureuses", "heureuse + s."),
      mc("Wie sagt man „ein neuer Freund“?", ["un nouveau ami", "un nouvel ami", "un nouvelle ami"], 1, "nouveau → nouvel vor Vokal."),
      mc("Weiblich von *actif*?", ["actife", "active", "activ"], 1, "-if → -ive."),
      ord(["C'est", "une", "petite", "lampe", "ancienne."], "C'est une petite lampe ancienne.")
    ])
  ]
});

D.add({ id: "a1-modalverben", lv: "A1", t: ["pouvoir, vouloir, devoir, savoir", "pouvoir, vouloir, devoir, savoir"], s: ["Können, wollen, müssen, wissen – mit Infinitiv, Höflichkeitsformen.", "Verbes modaux et politesse."], k: "modalverben pouvoir vouloir devoir savoir koennen wollen muessen wissen je voudrais infinitiv",
  b: [
    D.story("Je veux parler français", [
      ["Un soir, Oratio s'assoit au comptoir avec un cahier. « **Je veux** parler français, mais **je ne peux pas** encore. » Odile pose son torchon. « Moi, **je peux** vous aider. **Je sais** beaucoup de choses, et **je dois** surveiller la cuisine, mais **je peux** parler avec vous le soir, après la fermeture. »", "Eines Abends setzt sich Oratio mit einem Heft an die Theke. „Ich will Französisch sprechen, aber ich kann noch nicht.“ Odile legt ihr Geschirrtuch ab. „Ich kann Ihnen helfen. Ich weiß viele Dinge, und ich muss die Küche im Auge behalten, aber ich kann abends nach Ladenschluss mit Ihnen sprechen.“"],
      ["Samir ajoute : « **Nous pouvons** tous vous aider. **On doit** juste parler lentement. » – « Et **vous savez** pourquoi ? », demande Odile. « **Vous voulez** comprendre, **vous devez** écouter. **Savoir** une langue, c'est écouter dix mille phrases. » Oratio écrit : *vouloir, pouvoir, devoir, savoir*. Quatre verbes pour le même rêve.", "Samir fügt hinzu: „Wir können Ihnen alle helfen. Man muss nur langsam sprechen.“ – „Und wissen Sie, warum?“, fragt Odile. „Sie wollen verstehen, Sie müssen zuhören. Eine Sprache können heißt, zehntausend Sätze hören.“ Oratio schreibt: vouloir, pouvoir, devoir, savoir. Vier Verben für denselben Traum."],
      ["Lina arrive avec un cartable. « **Tu peux** venir à mon école vendredi ? **Les enfants veulent** rencontrer un monsieur qui répare l'électricité. » – « Mais **je ne sais pas** parler aux enfants ! » – « **Tu dois** seulement parler lentement, et **tu peux** apporter un tournevis. » Oratio hésite, puis dit : « D'accord. **Je veux bien.** »", "Lina kommt mit einer Schultasche. „Kannst du am Freitag in meine Schule kommen? Die Kinder wollen einen Herrn kennenlernen, der Strom repariert.“ – „Aber ich kann nicht mit Kindern sprechen!“ – „Du musst nur langsam sprechen, und du kannst einen Schraubenzieher mitbringen.“ Oratio zögert, dann sagt er: „Einverstanden. Gern.“"],
      ["Le vendredi, Oratio entre dans la classe de Lina. Vingt-quatre enfants le regardent avec de grands yeux. Une petite fille lève la main : « **Monsieur, vous savez** faire de la lumière ? » – « Oui, **je sais**. » – « **Vous pouvez** faire de la lumière **ici** ? » Il visse une lampe, appuie sur l'interrupteur, et la classe applaudit.", "Am Freitag betritt Oratio Linas Klasse. Vierundzwanzig Kinder schauen ihn mit großen Augen an. Ein kleines Mädchen hebt die Hand: „Monsieur, können Sie Licht machen?“ – „Ja, das kann ich.“ – „Können Sie hier Licht machen?“ Er schraubt eine Lampe ein, drückt auf den Schalter, und die Klasse applaudiert."],
      ["Après l'école, Lina et Oratio marchent vers le café. « Tu **sais**, Oratio, tu **peux** parler, **tu veux** parler, et **tu dois** simplement continuer. » – « **Je ne peux pas** arrêter, répond-il. **Je veux** même rêver en français. » Lina rit. « Alors **il faut** dormir dans une chambre qui parle français. La tienne, au sixième, est parfaite. »", "Nach der Schule gehen Lina und Oratio zum Café. „Weißt du, Oratio, du kannst sprechen, du willst sprechen, und du musst einfach weitermachen.“ – „Ich kann nicht aufhören“, antwortet er. „Ich will sogar auf Französisch träumen.“ Lina lacht. „Dann musst du in einem Zimmer schlafen, das Französisch spricht. Deins im sechsten Stock ist perfekt.“"]
    ], "→ Oratio apprend aussi le rythme d'une journée parisienne : se lever tôt, se dépêcher…"),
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
      tf("Odile peut parler avec Oratio après la fermeture.", true, "Après la fermeture."),
      tf("Oratio ne veut pas venir à l'école de Lina.", false, "Er sagt: Je veux bien."),
      tf("Les enfants applaudissent quand la lampe marche.", true, "Die Klasse applaudiert.")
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
    D.story("Une journée à Belleville", [
      ["Oratio **se réveille** à six heures et quart. Il **se lève**, il **se douche** à l'étage, parce que la salle de bains est sur le palier, puis il **s'habille** vite : un pantalon de travail, une chemise et ses chaussures de sécurité. Il **se brosse** les dents, **se peigne** et **se prépare** un thé noir.", "Oratio wacht um Viertel nach sechs auf. Er steht auf, duscht auf dem Stockwerk, denn das Badezimmer liegt auf dem Flur, und zieht sich dann schnell an: Arbeitshose, Hemd und Sicherheitsschuhe. Er putzt sich die Zähne, kämmt sich und macht sich einen schwarzen Tee."],
      ["À sept heures, il **se dépêche** : le métro ne l'attend pas. Il **s'arrête** à la boulangerie, il **se souvient** de dire « bonjour, madame » et de payer avec la monnaie exacte. Dans le métro, il **s'assoit** s'il y a une place libre et **s'endort** parfois cinq minutes, avec son sac sur les genoux.", "Um sieben Uhr beeilt er sich: Die Metro wartet nicht auf ihn. Er hält bei der Bäckerei an, erinnert sich daran, „bonjour, madame“ zu sagen und mit passendem Kleingeld zu zahlen. In der Metro setzt er sich, wenn ein Platz frei ist, und schläft manchmal fünf Minuten, den Rucksack auf den Knien."],
      ["À midi, Hugo et lui **se retrouvent** devant le camion. Ils **s'arrêtent** dans un petit restaurant : plat du jour, dessert et café pour douze euros. « **On s'assoit** ici, **on se repose** et **on se parle** un peu en français ! » dit Hugo. Oratio **s'amuse** de ce rythme : manger lentement, c'est aussi une règle.", "Mittags treffen er und Hugo sich vor dem Lieferwagen. Sie halten in einem kleinen Restaurant: Tagesgericht, Nachtisch und Kaffee für zwölf Euro. „Wir setzen uns hierhin, ruhen uns aus und unterhalten uns ein bisschen auf Französisch!“, sagt Hugo. Oratio amüsiert sich über diesen Rhythmus: Langsam zu essen ist auch eine Regel."],
      ["Le soir, Oratio **rentre** à Belleville et **s'arrête** au café. Lina **se repose** à une table, ses cahiers autour d'elle. « **Tu te couches** tôt, toi ? » – « Oui, vers dix heures. Et toi ? » – « Moi, **je me couche** tard : je corrige des cahiers jusqu'à minuit. » – « **Tu ne te plains pas** ? » – « Jamais. J'adore mon métier. »", "Abends kommt Oratio nach Belleville zurück und hält im Café an. Lina ruht sich an einem Tisch aus, ihre Hefte um sich herum. „Gehst du früh schlafen?“ – „Ja, gegen zehn Uhr. Und du?“ – „Ich gehe spät schlafen: Ich korrigiere bis Mitternacht Hefte.“ – „Beschwerst du dich nicht?“ – „Nie. Ich liebe meinen Beruf.“"],
      ["Avant de dormir, Oratio **se couche** sur son petit lit et **s'endort** en deux minutes, la fenêtre ouverte sur le bruit de la ville. Dans son rêve, il parle français avec tout le monde, et personne ne sourit. Au réveil, il se dit : « **Demain, je me lève** à six heures, et **je me dépêche**. Ça va être une bonne journée. »", "Vor dem Schlafen legt Oratio sich auf sein kleines Bett und schläft in zwei Minuten ein, das Fenster offen zum Lärm der Stadt. In seinem Traum spricht er mit allen Französisch, und niemand lächelt. Beim Aufwachen sagt er sich: „Morgen stehe ich um sechs Uhr auf und beeile mich. Das wird ein guter Tag.“"]
    ], "→ Un dimanche, Odile prépare la tarte de Marcel. Et Oratio doit l'aider."),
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
      ["Die Standseilbahn von Montmartre heißt **le funiculaire**. Sie bringt Fahrgäste seit **1900** zum Sacré-Cœur hinauf und fährt mit einem normalen Metro-Ticket.", "*le funiculaire* de Montmartre."],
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
      tf("Oratio se douche dans sa chambre.", false, "Die Dusche ist auf dem Flur (sur le palier)."),
      tf("Oratio et Hugo déjeunent dans un petit restaurant.", true, "Plat du jour, dessert et café."),
      tf("Lina se couche tôt.", false, "Sie geht spät schlafen (corrige des cahiers).")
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
    D.story("La tarte de Marcel", [
      ["Le dimanche matin, le café est fermé, mais la cuisine sent déjà la pomme et le beurre. Odile porte son tablier à fleurs et un grand sourire. « Oratio, **viens** ici ! **Lave-toi** les mains, **mets** ce tablier, et **écoute** bien : aujourd'hui, **tu fais** la tarte de Marcel avec moi. »", "Am Sonntagmorgen ist das Café geschlossen, aber die Küche riecht schon nach Apfel und Butter. Odile trägt ihre geblümte Schürze und ein breites Lächeln. „Oratio, komm her! Wasch dir die Hände, zieh diese Schürze an, und hör gut zu: Heute machst du mit mir die Tarte von Marcel.“"],
      ["« **Prends** deux cents grammes de farine, **ajoute** cent grammes de beurre, **mélange** avec les doigts… **Ne mets pas** trop d'eau ! **Fais** une boule et **laisse-la** reposer une heure au frais. » Oratio suit chaque mot et fait des gestes lents. Lina, adossée à la porte, filme la scène avec son téléphone.", "„Nimm zweihundert Gramm Mehl, gib hundert Gramm Butter dazu, vermische es mit den Fingern … Gib nicht zu viel Wasser dazu! Mach eine Kugel und lass sie eine Stunde kühl ruhen.“ Oratio befolgt jedes Wort und macht langsame Bewegungen. Lina lehnt an der Tür und filmt die Szene mit ihrem Handy."],
      ["« **Épluche** maintenant les pommes, **coupe-les** en petits morceaux et **mets-les** sur la pâte. **Ne coupe pas** trop gros, **fais attention** au couteau ! » – « **Pardon, Odile**, **répète**, s'il te plaît. » – « **Ne dis pas** « pardon » toute la journée ! **Dis** « comment ? ». Allez, **continue**, tu es doué ! »", "„Schäl jetzt die Äpfel, schneide sie in kleine Stücke und leg sie auf den Teig. Schneide nicht zu groß, pass auf das Messer auf!“ – „Entschuldigung, Odile, wiederhole das bitte.“ – „Sag nicht den ganzen Tag ‚pardon‘! Sag ‚comment?‘. Los, mach weiter, du bist begabt!“"],
      ["Pendant que la tarte cuit, ils boivent un café dans la cuisine. « **Regarde** cette recette, Oratio. » Odile ouvre un vieux cahier plein de taches de beurre. « C'est l'écriture de Marcel. À la fin, il écrit : « **Ne cherche pas** la perfection, **fais** avec le cœur. » C'est son seul secret. »", "Während die Tarte backt, trinken sie in der Küche einen Kaffee. „Sieh dir dieses Rezept an, Oratio.“ Odile schlägt ein altes Heft voller Butterflecken auf. „Das ist Marcels Handschrift. Am Ende schreibt er: ‚Such nicht die Perfektion, mach es mit dem Herzen.‘ Das ist sein einziges Geheimnis.“"],
      ["Quand Oratio sort la tarte du four, tout le monde arrive : Samir, madame Traoré, Lina. « **Goûtez**, dit Odile. **Soyez** honnêtes. » Chacun mange un morceau en silence. « **Dis** quelque chose ! », crie Hugo, venu en visite. « **Mangez** encore ! », répond Samir, la bouche pleine. Il n'y a plus rien dans le plat. C'est le meilleur compliment.", "Als Oratio die Tarte aus dem Ofen holt, kommen alle: Samir, Madame Traoré, Lina. „Probiert“, sagt Odile. „Seid ehrlich.“ Jeder isst schweigend ein Stück. „Sag was!“, ruft Hugo, der zu Besuch gekommen ist. „Esst noch!“, antwortet Samir mit vollem Mund. Im Teller ist nichts mehr übrig. Das ist das beste Kompliment."]
    ], "→ Lina propose de montrer à Oratio le canal Saint-Martin, après la tarte."),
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
      tf("Odile fait la tarte pour Oratio.", false, "Oratio macht die Tarte mit Odile."),
      tf("Marcel écrit : « Fais avec le cœur. »", true, "Er schreibt: Fais avec le cœur."),
      tf("Il reste beaucoup de tarte à la fin.", false, "Il n'y a plus rien dans le plat.")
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
    D.story("Sur le canal", [
      ["L'après-midi, Lina et Oratio quittent le café. Ils marchent **dans** la rue des Envierges, **devant** l'école, **derrière** l'église, puis ils descendent vers le canal Saint-Martin. « C'est **à** dix minutes **de** chez nous **à pied** », dit Lina. « **Entre** ma classe et le café, il y a tout Paris. »", "Am Nachmittag verlassen Lina und Oratio das Café. Sie gehen durch die Rue des Envierges, vor der Schule vorbei, hinter der Kirche entlang und steigen dann zum Canal Saint-Martin hinab. „Das sind zehn Minuten zu Fuß von uns“, sagt Lina. „Zwischen meiner Klasse und dem Café liegt ganz Paris.“"],
      ["Au canal, les gens sont assis **sur** les quais, **sous** les arbres, avec des sandwichs et des livres. Un bateau passe **sous** un petit pont. **À gauche**, il y a des cafés, **à droite**, un jardin. Lina montre : « **Tout droit**, il y a la place de la République. **Au bout** du canal, c'est la Seine. »", "Am Kanal sitzen die Leute auf den Kais, unter den Bäumen, mit Sandwiches und Büchern. Ein Boot fährt unter einer kleinen Brücke hindurch. Links gibt es Cafés, rechts einen Garten. Lina zeigt: „Geradeaus liegt der Place de la République. Am Ende des Kanals ist die Seine.“"],
      ["« **Pour aller** aux Buttes-Chaumont, **comment** on fait ? » demande Oratio. « Tu **prends** le métro ligne sept bis, **tu descends** à Buttes-Chaumont, **tu traverses** la rue et **tu es** dans le parc. Ou **tu continues** à pied **jusqu'à** la rue Manin. » – « Et **pour aller** au Père-Lachaise ? » – « **Chez** moi, c'est **à côté** ! »", "„Wie kommt man zu den Buttes-Chaumont?“, fragt Oratio. „Du nimmst die Metro-Linie sieben bis, steigst an Buttes-Chaumont aus, überquerst die Straße und bist im Park. Oder du gehst zu Fuß weiter bis zur Rue Manin.“ – „Und wie kommt man zum Père-Lachaise?“ – „Von mir aus ist das nebenan!“"],
      ["Ils s'assoient **au bord de** l'eau, **près du** pont. Lina sort deux petits sandwichs. « **Dans** ce sac, il y a aussi du chocolat. » – « Merci. » Oratio regarde les péniches. « À Munich, **il y a** des rivières, mais pas de canal. » – « Et **à** Paris, **il y a** tout : un canal, une rivière, un fleuve ! »", "Sie setzen sich ans Ufer, nahe der Brücke. Lina holt zwei kleine Sandwiches heraus. „In dieser Tasche ist auch Schokolade.“ – „Danke.“ Oratio schaut den Lastkähnen zu. „In München gibt es Flüsse, aber keinen Kanal.“ – „Und in Paris gibt es alles: einen Kanal, einen Fluss, einen Strom!“"],
      ["Le soir tombe, les lampes s'allument **le long du** quai. Oratio marche **à côté de** Lina, et leurs mains se touchent une fois, par hasard. Aucun des deux ne dit rien. Ils retournent **vers** le café en silence, mais **devant** la porte, Lina dit, très vite : « C'était une belle promenade. » – « Oui », dit Oratio. « Très belle. »", "Der Abend bricht an, die Laternen gehen entlang des Kais an. Oratio geht neben Lina, und ihre Hände berühren sich einmal, zufällig. Keiner von beiden sagt etwas. Sie gehen schweigend zum Café zurück, aber vor der Tür sagt Lina ganz schnell: „Das war ein schöner Spaziergang.“ – „Ja“, sagt Oratio. „Sehr schön.“"]
    ], "→ Le dimanche suivant, Odile invite Oratio au grand déjeuner de famille."),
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
      ["à", "in / an / zu (bei Städten)", "J'habite à Paris."],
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
      ["**Les passages couverts** sind überdachte Einkaufsgassen aus dem 19. Jahrhundert, die Straßen miteinander verbinden – man geht trocken von der Rue Montmartre zum Palais-Royal. Etwa zwanzig gibt es noch, zum Beispiel das **Passage des Panoramas**.", "*Les passages couverts* : galeries du XIXᵉ siècle."],
      ["**Dans** und **en** sind nicht gleich: *dans la voiture* (in dem bestimmten Auto), *en voiture* (mit dem Auto). *en* steht bei Transportmitteln (außer *à pied, à vélo*).", "*dans* ≠ *en* : *en voiture*, *à pied*."],
      ["**Chez** gibt es auf Deutsch nicht als ein Wort: *chez Lina* = bei Lina / zu Lina / in Linas Haus. *Je vais chez le médecin.* (zum Arzt)", "*chez* = « bei/zu » : *chez Lina*, *chez le médecin*."]
    ]),
    D.tief(["Vertiefung: Orts-Präpositionen", "Approfondissement : les prépositions de lieu"], [
      ["**Wo?** *à* (Stadt: *à Paris*), *en* (Land weiblich: *en France*), *au* (Land männlich: *au Portugal*), *aux* (Plural: *aux États-Unis*). **Woher?** *de/d'* (*de Paris, d'Allemagne*), *du* (*du Portugal*).", "**Villes et pays** : *à Paris, en France, au Portugal*."],
      ["**Lage:** *sur* (auf), *sous* (unter), *dans* (in), *devant* (vor), *derrière* (hinter), *entre* (zwischen), *à côté de* (neben), *en face de* (gegenüber), *près de* (nahe bei), *loin de* (weit von).", "**Position** : *sur, sous, dans, devant, derrière…*"],
      ["**à + le = au, de + le = du:** *à côté du café*, *près de la gare*. Bei *de la / de l'* ändert sich nichts.", "*à côté du café*, *près de la gare*."],
      ["**Richtung:** *vers* (in Richtung), *jusqu'à* (bis), *par* (durch, über): *Il passe par Paris.* *Je vais jusqu'à la gare.*", "**Direction** : *vers, jusqu'à, par*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Le canal Saint-Martin est à dix minutes à pied.", true, "À dix minutes à pied."),
      tf("Les Buttes-Chaumont sont à côté du café.", false, "Man nimmt die Metro (ligne 7 bis)."),
      tf("Oratio et Lina se touchent la main par hasard.", true, "Leurs mains se touchent une fois.")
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
    D.story("Le déjeuner du dimanche", [
      ["Le dimanche, au café, on déjeune en famille : Odile, Lina, Samir, madame Traoré et, ce jour-là, Oratio. Sur la grande table, il y a **du pain**, **de la salade**, **des radis**, **du fromage** et **de l'eau**. Odile prépare **un poulet rôti** avec **des pommes de terre** et **du thym**.", "Sonntags isst man im Café im Familienkreis: Odile, Lina, Samir, Madame Traoré und an diesem Tag Oratio. Auf dem großen Tisch stehen Brot, Salat, Radieschen, Käse und Wasser. Odile bereitet ein gebratenes Hähnchen mit Kartoffeln und Thymian zu."],
      ["« Vous voulez **du vin** ? » demande Samir. « Un peu, oui. » – « Et **de la moutarde** ? » – « Non, merci, je ne mange **pas de** moutarde. » – « Il n'y a **pas de** problème. Tu veux **des légumes** ? Prends **un peu de** chaque chose ! » Oratio met **trois** radis, **une** tranche de pain et **beaucoup de** salade dans son assiette.", "„Wollen Sie Wein?“, fragt Samir. „Ein bisschen, ja.“ – „Und Senf?“ – „Nein, danke, ich esse keinen Senf.“ – „Kein Problem. Willst du Gemüse? Nimm von jedem ein bisschen!“ Oratio legt drei Radieschen, eine Scheibe Brot und viel Salat auf seinen Teller."],
      ["Le poulet arrive, doré, avec **des pommes de terre** et **de l'ail**. Odile coupe de grands morceaux. « Pour les Français, un bon repas, c'est **de l'entrée**, **du plat**, **du fromage** et **du dessert**. » – « **Beaucoup** de choses ! » – « On mange lentement, **on ne regarde pas** le téléphone, on parle. C'est ça, le déjeuner du dimanche. »", "Das Hähnchen kommt goldbraun, mit Kartoffeln und Knoblauch. Odile schneidet große Stücke ab. „Für die Franzosen besteht ein gutes Essen aus Vorspeise, Hauptgericht, Käse und Nachtisch.“ – „Viele Sachen!“ – „Man isst langsam, man schaut nicht aufs Handy, man redet. Das ist das Sonntagsessen.“"],
      ["Pour le fromage, Samir apporte une planche avec **du camembert**, **du brie** et **du comté**. « Le fromage, on le mange **avec du pain**, pas **avec de la confiture** ! » Oratio goûte le camembert : c'est fort, coulant, très français. « J'aime **ce** fromage. » – « Alors, tu es presque parisien », dit Lina.", "Zum Käse bringt Samir ein Brett mit Camembert, Brie und Comté. „Den Käse isst man mit Brot, nicht mit Marmelade!“ Oratio probiert den Camembert: Er ist kräftig, cremig, sehr französisch. „Ich mag diesen Käse.“ – „Dann bist du fast Pariser“, sagt Lina."],
      ["Pour le dessert, il reste un morceau de la tarte de Marcel. Odile le coupe en cinq. « **Il n'y a plus de** tarte après ça. » Chacun prend **un petit morceau**, et pendant dix minutes, personne ne parle : on **boit du café** et on mange la tarte. Oratio regarde les visages et pense : « Voilà ce qui manque à beaucoup de villes. »", "Zum Nachtisch bleibt ein Stück von Marcels Tarte. Odile schneidet es in fünf. „Danach gibt es keine Tarte mehr.“ Jeder nimmt ein kleines Stück, und zehn Minuten lang spricht niemand: Man trinkt Kaffee und isst die Tarte. Oratio schaut auf die Gesichter und denkt: „Das fehlt in vielen Städten.“"]
    ], "→ Le lundi, la pluie arrive sur Belleville, et dans la chambre d'Oratio…"),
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
      tf("Oratio mange de la moutarde.", false, "Je ne mange pas de moutarde."),
      tf("Pour les Français, un bon repas a quatre parties.", true, "Entrée, plat, fromage, dessert."),
      tf("Il reste beaucoup de tarte après le repas.", false, "Il n'y a plus de tarte.")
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
    D.story("Il pleut sur Belleville", [
      ["En octobre, il **pleut** presque tous les jours à Paris. Le ciel est gris, les rues sont mouillées, et dans la chambre d'Oratio, **il fait froid**. **Il y a** un petit radiateur, mais il ne marche pas bien. Le matin, Oratio met deux pulls pour boire son thé. « **Il fait** dix degrés dans ma chambre ! », dit-il à Lina.", "Im Oktober regnet es in Paris fast jeden Tag. Der Himmel ist grau, die Straßen sind nass, und in Oratios Zimmer ist es kalt. Es gibt einen kleinen Heizkörper, aber er funktioniert nicht gut. Morgens zieht Oratio zwei Pullover an, um seinen Tee zu trinken. „In meinem Zimmer sind es zehn Grad!“, sagt er zu Lina."],
      ["« **Il y a** une solution », dit Odile. « Madame Traoré a **un** radiateur en plus à la cave. » – « Merci. Et **dans** la chambre, **il n'y a pas** de bonne lampe, **il y a** seulement **une** lampe qui clignote. » – « Tu es électricien ! » rit Lina. « **Tu peux** réparer ta lampe ! » – « Je n'ai pas **mes** outils ici. » – « **Samir** a une boîte à outils. »", "„Es gibt eine Lösung“, sagt Odile. „Madame Traoré hat einen zusätzlichen Heizkörper im Keller.“ – „Danke. Und in dem Zimmer gibt es keine gute Lampe, es gibt nur eine, die flackert.“ – „Du bist Elektriker!“, lacht Lina. „Du kannst deine Lampe reparieren!“ – „Ich habe meine Werkzeuge nicht hier.“ – „Samir hat eine Werkzeugkiste.“"],
      ["Le soir, avec la boîte de Samir, Oratio **répare** sa lampe. Il y a un fil coupé, un vieux bouchon, et dans le mur, une boîte de dérivation toute noire. « C'est dangereux », pense-t-il. Il coupe le courant et refait l'installation proprement. Quand la lumière revient, **il y a** enfin un cercle jaune sur la table, et il est fier.", "Abends repariert Oratio mit Samirs Kiste seine Lampe. Es gibt ein durchtrenntes Kabel, einen alten Stecker, und in der Wand eine ganz schwarze Abzweigdose. „Das ist gefährlich“, denkt er. Er schaltet den Strom ab und macht die Installation sauber neu. Als das Licht wiederkommt, liegt endlich ein gelber Kreis auf dem Tisch, und er ist stolz."],
      ["Le lendemain, Odile frappe à la porte de la chambre, avec un plateau. « **Il pleut** à verse, **il y a** du vent, et **il fait** froid : **il faut** un chocolat chaud. » Elle voit la lampe. « C'est toi qui as réparé ça ? » – « Oui. » – « Alors tu peux aussi regarder **l'électricité du café**. Les lumières clignotent depuis un an. »", "Am nächsten Tag klopft Odile mit einem Tablett an die Zimmertür. „Es regnet in Strömen, es ist windig, und es ist kalt: Da braucht man eine heiße Schokolade.“ Sie sieht die Lampe. „Hast du das repariert?“ – „Ja.“ – „Dann kannst du dir auch die Elektrik des Cafés ansehen. Die Lichter flackern seit einem Jahr.“"],
      ["Le samedi suivant, Oratio passe quatre heures dans le sous-sol du café, avec une lampe frontale et un tournevis. Il remplace deux vieux fusibles, change un interrupteur et teste chaque prise. Quand tout marche, Samir applaudit. Odile ne dit rien : elle pose juste sa main sur l'épaule d'Oratio. « **Merci** », dit-elle. Pour elle, c'est un mot rare et lourd.", "Am folgenden Samstag verbringt Oratio vier Stunden im Keller des Cafés, mit Stirnlampe und Schraubenzieher. Er ersetzt zwei alte Sicherungen, wechselt einen Schalter und testet jede Steckdose. Als alles funktioniert, klatscht Samir. Odile sagt nichts: Sie legt nur ihre Hand auf Oratios Schulter. „Danke“, sagt sie. Für sie ist das ein seltenes und gewichtiges Wort."]
    ], "→ En novembre, Odile prépare une grande fête pour Noël."),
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
      tf("Il fait froid dans la chambre d'Oratio.", true, "Il fait dix degrés."),
      tf("Oratio répare la lampe de sa chambre.", true, "Er repariert sie mit Samirs Werkzeug."),
      tf("Odile ne dit jamais merci.", false, "Sie sagt es selten – aber hier sagt sie es.")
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
    D.story("Noël va arriver", [
      ["En décembre, Paris s'illumine. Des guirlandes dorées traversent la rue de Belleville, et dans chaque vitrine, il y a un sapin. Chez Odile aussi, **on va préparer** Noël. « Cette année, **nous allons faire** un grand repas pour le quartier », annonce Odile. « **Je vais inviter** tout le monde ! »", "Im Dezember erstrahlt Paris. Goldene Girlanden hängen über der Rue de Belleville, und in jedem Schaufenster steht ein Tannenbaum. Auch bei Odile bereitet man Weihnachten vor. „Dieses Jahr machen wir ein großes Essen für das Viertel“, kündigt Odile an. „Ich werde alle einladen!“"],
      ["« Qu'est-ce que **tu vas cuisiner**, mamie ? » demande Lina. « **Je vais faire** une dinde aux marrons et une bûche de Noël. **Samir va préparer** les entrées, et **Oratio va décorer** le café. » – « Moi ? » – « Oui, **tu vas installer** des guirlandes lumineuses : tu es électricien ! » Oratio rit. « Alors, **je vais commencer** demain. »", "„Was wirst du kochen, Omi?“, fragt Lina. „Ich mache einen Truthahn mit Maronen und eine Weihnachtsroulade. Samir bereitet die Vorspeisen zu, und Oratio dekoriert das Café.“ – „Ich?“ – „Ja, du installierst Lichterketten: Du bist Elektriker!“ Oratio lacht. „Dann fange ich morgen an.“"],
      ["Les jours suivants, Oratio est très occupé. Il **vient de finir** une journée de travail, et il **vient d'arriver** au café quand Odile lui donne trois cartons de lumières. « Tu **viens de dire** que tu es fatigué ! » – « C'est vrai, mais **je viens aussi de comprendre** que j'aime ça. » Pendant deux heures, il accroche, branche et teste chaque guirlande.", "In den folgenden Tagen ist Oratio sehr beschäftigt. Er hat gerade einen Arbeitstag beendet und ist eben im Café angekommen, als Odile ihm drei Kartons mit Lichtern gibt. „Du hast gerade gesagt, dass du müde bist!“ – „Das stimmt, aber ich habe auch gerade verstanden, dass ich das gern mache.“ Zwei Stunden lang hängt er auf, schließt an und testet jede Lichterkette."],
      ["Lina entre, ses cheveux pleins de neige. « Oh ! **Vous venez de** terminer ? C'est magnifique ! » Dans le café, des centaines de petites lumières blanches brillent aux fenêtres, sur le comptoir et dans le sapin. « **On va** vraiment **avoir** le plus beau Noël du quartier », dit Samir. « **Il va** même **neiger** ! », ajoute Odile, qui regarde par la fenêtre.", "Lina kommt herein, ihre Haare voller Schnee. „Oh! Seid ihr gerade fertig geworden? Das ist wunderschön!“ Im Café leuchten Hunderte kleiner weißer Lichter an den Fenstern, auf der Theke und im Tannenbaum. „Wir werden wirklich das schönste Weihnachten im Viertel haben“, sagt Samir. „Es wird sogar schneien!“, fügt Odile hinzu, die aus dem Fenster schaut."],
      ["Ce soir-là, Lina et Oratio regardent la neige tomber sur la rue. « **Qu'est-ce que tu vas faire** après Noël ? », demande Lina. « **Je vais continuer** à apprendre le français, et **je vais rester** à Paris. » – « Pour un an ? » – « Peut-être plus. » Lina sourit sans répondre. Elle serre son écharpe rouge et regarde les lumières.", "An diesem Abend sehen Lina und Oratio zu, wie der Schnee auf die Straße fällt. „Was wirst du nach Weihnachten machen?“, fragt Lina. „Ich werde weiter Französisch lernen und in Paris bleiben.“ – „Ein Jahr lang?“ – „Vielleicht länger.“ Lina lächelt, ohne zu antworten. Sie zieht ihren roten Schal enger und betrachtet die Lichter."]
    ], "→ Avant Noël, tout le quartier se retrouve au marché de Belleville."),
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
      tf("Oratio va décorer le café.", true, "Il va installer des guirlandes."),
      tf("Odile va faire une dinde et une bûche de Noël.", true, "Une dinde aux marrons et une bûche."),
      tf("Il neige déjà quand Odile annonce Noël.", false, "Es schneit erst am Abend (il va neiger).")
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
    D.story("Au marché de Belleville", [
      ["Le vendredi avant Noël, Oratio et Lina vont au marché du boulevard de Belleville. Il y a des centaines de stands : fruits, légumes, poissons, fromages, vêtements, épices. La foule est dense, les marchands crient : « **Trois euros** le kilo ! Les belles tomates ! Qui en veut ? » Oratio sourit : il comprend presque tout.", "Am Freitag vor Weihnachten gehen Oratio und Lina zum Markt am Boulevard de Belleville. Es gibt Hunderte von Ständen: Obst, Gemüse, Fisch, Käse, Kleidung, Gewürze. Die Menge ist dicht, die Händler rufen: „Drei Euro das Kilo! Schöne Tomaten! Wer will welche?“ Oratio lächelt: Er versteht fast alles."],
      ["« **Combien** coûtent les clémentines ? » – « **Deux euros cinquante** le kilo. » – « Je prends **un kilo**, s'il vous plaît. » – « Voilà, un kilo. Et avec ça ? » – « **Cinq cents grammes** de champignons et **une douzaine** d'œufs. » Le marchand pèse tout et donne le prix : « **Neuf euros vingt**. » Oratio paie avec un billet de dix. « Et **la monnaie** ! »", "„Wie viel kosten die Clementinen?“ – „Zwei Euro fünfzig das Kilo.“ – „Ich nehme ein Kilo, bitte.“ – „Bitte, ein Kilo. Und sonst?“ – „Fünfhundert Gramm Champignons und ein Dutzend Eier.“ Der Händler wiegt alles ab und nennt den Preis: „Neun Euro zwanzig.“ Oratio zahlt mit einem Zehner. „Und das Wechselgeld!“"],
      ["« **C'est trop cher** ! », dit Lina devant un stand de foie gras. « Mon salaire d'institutrice, ce n'est pas pour ça. » Un peu plus loin, ils trouvent une petite boîte en bois peinte, à **douze euros** : « Pour Odile », dit Oratio. « Pour mettre ses cartes postales. » – « C'est joli. » – « **Je la prends**. Et le papier cadeau, **c'est combien** ? » – « Gratuit », répond la marchande.", "„Das ist zu teuer!“, sagt Lina vor einem Stand mit Gänseleber. „Dafür reicht mein Lehrerinnengehalt nicht.“ Etwas weiter finden sie eine kleine bemalte Holzkiste für zwölf Euro: „Für Odile“, sagt Oratio. „Für ihre Postkarten.“ – „Die ist hübsch.“ – „Die nehme ich. Und das Geschenkpapier, wie viel kostet das?“ – „Gratis“, antwortet die Händlerin."],
      ["Ils rentrent avec trois sacs lourds. Au café, Odile les attend, assise au comptoir, sans tablier. Elle a une enveloppe devant elle, la même que le jour des photos. Cette fois, elle est ouverte. « Asseyez-vous, les enfants », dit-elle. « Je dois vous dire quelque chose, avant le grand repas. » Sa voix est calme, mais Oratio voit ses mains trembler.", "Sie kommen mit drei schweren Taschen zurück. Im Café wartet Odile an der Theke, ohne Schürze. Vor ihr liegt ein Umschlag, derselbe wie am Tag der Fotos. Diesmal ist er geöffnet. „Setzt euch, Kinder“, sagt sie. „Ich muss euch etwas sagen, vor dem großen Essen.“ Ihre Stimme ist ruhig, aber Oratio sieht, wie ihre Hände zittern."],
      ["« Madame Vidal, la propriétaire de l'immeuble, est très malade. Ses enfants veulent vendre la maison. Mon **bail** finit en septembre, et je ne sais pas si on va le renouveler. » Il y a un grand silence. Lina prend la main de sa grand-mère. Oratio regarde les lumières de Noël, si belles et si fragiles. « On va trouver une solution », dit-il. Il ne sait pas encore comment, mais il le dit avec toute sa force.", "„Madame Vidal, die Besitzerin des Hauses, ist sehr krank. Ihre Kinder wollen das Haus verkaufen. Mein Mietvertrag läuft im September aus, und ich weiß nicht, ob man ihn verlängert.“ Es herrscht großes Schweigen. Lina nimmt die Hand ihrer Großmutter. Oratio schaut auf die Weihnachtslichter, so schön und so zerbrechlich. „Wir werden eine Lösung finden“, sagt er. Er weiß noch nicht wie, aber er sagt es mit aller Kraft."]
    ], "→ Fin de l'Étape A1. Un an, un café, une famille… et un combat qui commence."),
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
      ["**Belleville** ist ein bunter Stadtteil im Osten von Paris mit Menschen aus aller Welt. Der Markt am Boulevard de Belleville findet **dienstags und freitags** statt und ist günstiger als viele Märkte im Zentrum.", "*Belleville* : quartier populaire, marché mardi et vendredi."],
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
