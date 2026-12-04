// Deutschkurs A1 – Teil 2 (Lektionen 8–14)
(function(){
var D = DE, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, story = D.story, gl = D.gl, tf = D.tf, gc = D.gc, gn = D.gn;

D.add({ id: "a1-possessiv", lv: "A1", t: ["Familie und Possessivartikel", "La famille et les possessifs"], s: ["mein, dein, sein, ihr … und das Vokabular zur Familie.", "mein, dein, sein, ihr … et le vocabulaire de la famille."], k: "possessiv mein dein sein ihr unser euer familie possessifs mon ton son leur famille",
  b: [
    p("**Ziel dieses Kapitels:** Du sagst, was dir gehört: mein, dein, sein, ihr, unser. Zuerst besuchen Oratio und Lena Toms Familie.", "**Objectif de ce chapitre :** tu dis ce qui t'appartient : mein, dein, sein, ihr, unser. D'abord Oratio et Lena rendent visite à la famille de Tom."),
    story("Besuch bei Toms Familie", [
      ["Toms Familie wohnt über der Bäckerei in Sendling. Es riecht nach Zimt und warmem Brot, und im Wohnzimmer steht ein Weihnachtsbaum – in zwei Wochen ist Heiligabend. Oratio bleibt in der Tür stehen. **Seine** Hände sind kalt, aber hier ist es warm. Er hat lange nicht mehr in einer Familienwohnung gestanden.", "La famille de Tom habite au-dessus de la boulangerie, à Sendling. Ça sent la cannelle et le pain chaud, et dans le salon il y a un sapin de Noël – dans deux semaines, c'est le réveillon. Oratio reste sur le seuil. **Ses** mains sont froides, mais ici il fait chaud. Il y a longtemps qu'il n'était plus entré dans l'appartement d'une famille."],
      ["„**Das** ist **meine** Mutter“, sagt Tom. „**Das** ist **mein** Vater, und **das** ist **meine** kleine Schwester Mia.“ Toms Mutter umarmt Oratio sofort. „**Unser** Haus ist **dein** Haus“, sagt sie. Der Vater schüttelt ihm die Hand. Mia fragt: „Hast du **eine** Familie? Wo ist **deine** Mutter?“ Es wird still. Alle schauen Oratio an.", "« Voici **ma** mère », dit Tom. « Voici **mon** père, et voici **ma** petite sœur Mia. » La mère de Tom serre tout de suite Oratio dans ses bras. « **Notre** maison est **ta** maison », dit-elle. Le père lui serre la main. Mia demande : « Tu as **une** famille ? Où est **ta** mère ? » Le silence tombe. Tout le monde regarde Oratio."],
      ["„**Meine** Mutter ist weit weg“, sagt er. Sein Telefon klingelt, als hätte es zugehört. Er geht auf den Flur. „Maman?“ Am anderen Ende ist **ihre** Stimme, warm und müde. „**Dein** Essen, mein Sohn, isst du gut? Und **deine** Wohnung – ist sie warm?“ – „Ja, Mama.“ – „Und **deine** Freunde? Hast du Freunde?“ Er schluckt. „Ja. Ich habe Freunde.“ Sie weint ein bisschen. Er auch.", "« **Ma** mère est loin », dit-il. Son téléphone sonne, comme s'il avait écouté. Il sort dans le couloir. « Maman ? » À l'autre bout, c'est **sa** voix, chaude et fatiguée. « **Ton** repas, mon fils, tu manges bien ? Et **ton** appartement – est-il chaud ? » – « Oui, maman. » – « Et **tes** amis ? Tu as des amis ? » Il avale sa salive. « Oui. J'ai des amis. » Elle pleure un peu. Lui aussi."],
      ["Als er auflegt, steht jemand hinter ihm. Lena. Sie ist mit Tom gekommen, aber er hat sie nicht gesehen. „**Deine** Mama?“, fragt sie leise. Er nickt. Lena nimmt **ihren** roten Schal ab und legt ihn um **seine** Schultern. Kein Wort. Der Schal riecht nach Orange und nach Schnee. Oratio vergisst für einen Moment alles: den Schlüssel, die Stimme in der Wand, die Fragen.", "Quand il raccroche, quelqu'un se tient derrière lui. Lena. Elle est venue avec Tom, mais il ne l'a pas vue. « **Ta** maman ? », demande-t-elle doucement. Il acquiesce. Lena retire **son** écharpe rouge et la pose sur **ses** épaules. Pas un mot. L'écharpe sent l'orange et la neige. Oratio oublie un instant tout : la clé, la voix dans le mur, les questions."],
      ["„**Meine** Familie ist auch weit weg“, sagt Lena. Ihre Stimme klingt anders. Echter. „Ich habe niemanden hier.“ Dann geht sie zurück ins Wohnzimmer. Oratio bleibt im Flur, den Schal um den Hals. Am Haken hängt Lenas Tasche. Sie ist offen. Oben liegt ein Brief, und auf dem Brief steht ein Name, den Oratio kennt: **FALK Immobilien.**", "« **Ma** famille aussi est loin », dit Lena. Sa voix sonne autrement. Plus vraie. « Je n'ai personne ici. » Puis elle retourne au salon. Oratio reste dans le couloir, l'écharpe autour du cou. Au crochet pend le sac de Lena. Il est ouvert. Dessus, il y a une lettre, et sur la lettre un nom qu'Oratio connaît : **FALK Immobilien.**"]
    ], "→ Lena hat keine Familie hier. Aber in ihrer Tasche liegt ein Brief von „FALK Immobilien“. Das ist die Firma, die Bergers Haus kaufen will."),    p("Possessivartikel zeigen, **wem** etwas gehört. Sie richten sich nach dem **Besitzer** (ich → mein) und bekommen die Endung des **Besitzten** (wie bei „ein / kein“).", "Les articles possessifs montrent **à qui** appartient quelque chose. Ils dépendent du **possesseur** (ich → mein) et prennent la terminaison de la **chose possédée** (comme « ein / kein »)."),
    tb(["Person", "Possessivartikel", "Beispiel"], [["ich", "mein", "mein Vater, meine Mutter, mein Kind"], ["du", "dein", "dein Bruder, deine Schwester"], ["er", "sein", "sein Hund, seine Katze"], ["sie", "ihr", "ihr Mann, ihre Tochter"], ["es", "sein", "sein Spielzeug"], ["wir", "unser", "unser Haus, unsere Lehrerin"], ["ihr", "euer", "euer Auto, eure Kinder"], ["sie (Pl.)", "ihr", "ihr Garten, ihre Eltern"], ["Sie (höflich)", "Ihr", "Ihr Name, Ihre Adresse"]]),
    tb(["Endungen wie ein/kein", "maskulin", "feminin", "neutral", "Plural"], [["Nominativ", "mein Bruder", "mein**e** Schwester", "mein Kind", "mein**e** Kinder"], ["Akkusativ", "mein**en** Bruder", "mein**e** Schwester", "mein Kind", "mein**e** Kinder"]]),
    warn("**Sein** (sein Vater) = *son père à lui*, **ihr** (ihr Vater) = *son père à elle*. Im Französischen sagt man „son père“ für beide – im Deutschen richtet sich das Possessivum nach dem **Besitzer**: Anna und **ihr** Vater, Paul und **sein** Vater. Und **euer** verliert das zweite e: eu**r**e (eure Kinder), nicht „euere“.", "**sein** (sein Vater) = son père à lui, **ihr** (ihr Vater) = son père à elle. En allemand le possessif suit le **possesseur** : Anna und **ihr** Vater, Paul und **sein** Vater. Et **euer** perd son 2ᵉ e : eu**r**e Kinder, pas « euere »."),
    voc("Die Familie", [["die Familie", "famille"], ["die Eltern", "parents"], ["der Vater / die Mutter", "père / mère"], ["der Sohn / die Tochter", "fils / fille"], ["der Bruder / die Schwester", "frère / sœur"], ["die Geschwister", "frères et sœurs"], ["der Großvater / die Großmutter", "grand-père / grand-mère"], ["die Großeltern", "grands-parents"], ["der Onkel / die Tante", "oncle / tante"], ["der Cousin / die Cousine", "cousin / cousine"], ["der Mann / die Frau", "mari, homme / femme"], ["das Kind, die Kinder", "enfant(s)"], ["verheiratet / ledig / geschieden", "marié / célibataire / divorcé"], ["der Freund / die Freundin", "ami(e) / copain, copine"]]),
    ex([["Das ist meine Familie. Mein Vater heißt Peter, meine Mutter heißt Anna.", "Voici ma famille. Mon père s'appelle Peter, ma mère s'appelle Anna."], ["Hast du Geschwister? – Ja, ich habe einen Bruder und zwei Schwestern.", "As-tu des frères et sœurs ? – Oui, j'ai un frère et deux sœurs."], ["Wie heißt deine Schwester? – Sie heißt Lea. Ihr Mann heißt Tom.", "Comment s'appelle ta sœur ? – Elle s'appelle Lea. Son mari s'appelle Tom."]]),
    h("Ein Stammbaum beschreiben", "Décrire un arbre généalogique"),
    dlg("Dialog: Mein Foto", [["A", "Wer ist das auf dem Foto?", "Qui est-ce sur la photo ?"], ["B", "Das ist mein Opa. Er ist 80 und wohnt bei uns.", "C'est mon papi. Il a 80 ans et habite chez nous."], ["A", "Und die Frau neben ihm?", "Et la femme à côté de lui ?"], ["B", "Das ist meine Oma. Ihre Katze heißt Mimi.", "C'est ma mamie. Son chat s'appelle Mimi."]]),
    h("So wählst du das richtige Wort", "Comment choisir le bon mot"),
    gl("", [
      ["Besitzer → Wortstamm", ["Zuerst fragst du: **Wer** besitzt es? ich → **mein-**, du → **dein-**, er/es → **sein-**, sie → **ihr-**, wir → **unser-**, ihr → **euer-**, sie (Pl.)/Sie → **ihr-/Ihr-**.", "D'abord tu demandes : **qui** le possède ? ich → **mein-**, du → **dein-**, er/es → **sein-**, sie → **ihr-**, wir → **unser-**, ihr → **euer-**, sie (pl.)/Sie → **ihr-/Ihr-**."], "**Anna** und **ihr** Vater.", "Anna et son père (à elle)."],
      ["Sache → Endung", ["Dann hängst du die Endung des **Nomens** an: feminin und Plural → **-e**; maskulin Akkusativ → **-en**; sonst keine Endung.", "Ensuite tu ajoutes la terminaison du **nom** : féminin et pluriel → **-e** ; masculin à l'accusatif → **-en** ; sinon pas de terminaison."], "mein Vater · meine Mutter · mein**en** Vater (Akk.)", "mon père · ma mère · mon père (acc.)"]
    ]),
    D.krass([
      ["**ihr** hat drei Gesichter: „Ihr Hund“ kann heißen: **ihr** Hund (ihr gehört der Hund), **ihr** Hund (ihnen gehört er) oder **Ihr** Hund (formelles Sie, groß geschrieben). Nur der Kontext zeigt es.", "**ihr** a trois visages : « Ihr Hund » peut vouloir dire son chien (à elle), leur chien ou votre chien (vouvoiement, majuscule)."],
      ["Bei **euer** fällt das e weg, sobald eine Endung kommt: **eure** Kinder, nicht „euere“.", "Avec **euer** le e tombe dès qu'il y a une terminaison : **eure** Kinder, pas « euere »."],
      ["Der Besitzer bestimmt die Wortwahl, die Sache die Endung: „Er liebt **seine** Frau.“ – „Sie liebt **ihren** Mann.“ Das ist ein Unterschied zum Französischen, wo nur die Sache zählt (son / sa / ses).", "Le possesseur détermine le mot, la chose la terminaison. Différence avec le français où seule la chose compte (son / sa / ses)."]
    ]),
    D.tief(["Vertiefung: Possessivartikel richtig deklinieren", "Approfondissement : décliner les possessifs"], [
      ["Possessivartikel werden wie **ein/kein** dekliniert: mein**en** Bruder (Akk. mask.), mein**e** Schwester, mein Kind, mein**e** Eltern.", "Les possessifs se déclinent comme **ein/kein** : mein**en** Bruder (acc. masc.)."],
      ["Im Nominativ Maskulin und Neutrum gibt es **keine** Endung: mein Vater, mein Haus. Im Plural und Femininum ist es **-e**: meine Mutter, meine Eltern.", "Au nominatif masculin et neutre : **pas** de terminaison. Féminin et pluriel : **-e**."],
      ["Den Besitz zeigt man auch mit **von + Dativ** („das Auto von Koffi“) oder, geschrieben, mit **-s**: „Koffis Auto“. Kein Apostroph im Deutschen! („Koffi's Auto“ ist ein Fehler.)", "On exprime aussi la possession avec **von + datif** ou **-s** : « Koffis Auto ». Pas d'apostrophe !"],
      ["Merke die Familien: **die Eltern** = Vater + Mutter, **die Geschwister** = Brüder + Schwestern, **die Großeltern**. „Eltern“ gibt es nur im Plural.", "Retiens : **die Eltern**, **die Geschwister**, **die Großeltern** – pluriel seulement."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Toms Familie wohnt über der Bäckerei.", true, "Ja: in Sendling."),
      tf("Mia ist Toms Mutter.", false, "Falsch: Mia ist seine kleine **Schwester**."),
      tf("Oratios Mutter ruft an.", true, "Ja."),
      tf("Lena legt Oratio ihren Schal um die Schultern.", true, "Ja: einen roten Schal.")
    ]),
    xg("Welches Wort passt? (Wähle)", "Quel mot convient ? (choisis)", [
      gc("Anna und ___ Vater", "ihr", "Besitzerin = Anna (sie) → ihr."),
      gc("Paul und ___ Mutter", "seine", "Besitzer = Paul (er), Mutter = feminin → seine."),
      gc("Wir lieben ___ Haus.", "unser", "wir → unser; Haus = neutral → keine Endung."),
      gc("Ich rufe ___ Bruder an.", "meinen", "Bruder = maskulin, Akkusativ → meinen."),
      gc("Ihr habt ___ Kinder gern.", "eure", "ihr → euer; Plural → eure (das zweite e fällt weg).")
    ]),
    xg("Schreib selbst", "Écris toi-même", [
      gn("Das ist ___ (ich) Schwester.", "meine", "ich + feminin → meine."),
      gn("Wo ist ___ (du) Buch?", "dein", "du + neutral → dein."),
      gn("Wir besuchen ___ (wir) Großeltern.", "unsere", "wir + Plural → unsere.")
    ]),
    xg("Ordne zu: Wer gehört zu wem?", "Associe : qui va avec qui ?", [
      mat([["ich", "mein"], ["du", "dein"], ["wir", "unser"], ["ihr", "euer"], ["Sie (höflich)", "Ihr"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Ich liebe ___ Frau. (Possessiv, er → sie gehört ihm)", "seine", "Besitzer er → sein-, Frau feminin → seine."),
      gn("Das ist ___ Haus. (wir; neutrum)", "unser", "Neutrum Nominativ: keine Endung."),
      gn("Wo sind ___ Kinder? (ihr, Plural)", "eure", "euer + e: eure Kinder."),
      mc("Welche Schreibung ist richtig?", ["Koffi's Auto", "Koffis Auto", "Koffies Auto"], 1, "Kein Apostroph beim Genitiv-s."),
      mc("„Ihr Hund“, groß geschrieben, bedeutet …", ["Hund von ihr", "Hund von ihnen", "Hund von Ihnen (formell)"], 2, "Groß = Sie-Form.")
    ])
  ] });

D.add({ id: "a1-modal", lv: "A1", t: ["Modalverben: können, müssen, wollen …", "Les verbes modaux : können, müssen, wollen …"], s: ["Können, müssen, dürfen, wollen, möchten, sollen – und die Satzklammer.", "Können, müssen, dürfen, wollen, möchten, sollen – et la parenthèse verbale."], k: "modalverben können müssen dürfen wollen möchten sollen satzklammer verbes modaux pouvoir devoir vouloir",
  b: [
    p("**Ziel dieses Kapitels:** Du sagst, was du kannst, musst, darfst und willst. Zuerst ein ernstes Gespräch mit Herrn Berger.", "**Objectif de ce chapitre :** tu dis ce que tu peux, dois, as le droit de faire et veux. D'abord une conversation sérieuse avec monsieur Berger."),
    story("Im Keller", [
      ["Am Abend regnet es wieder. Es klopft an der Tür: dreimal kurz, einmal lang. Oratio öffnet. Vor ihm steht Herr Berger, nass und müde, aber aufrecht wie ein Soldat. „**Können** Sie mit mir kommen?“, fragt er. „Ich **muss** Ihnen etwas zeigen. Und ich **darf** es nur Ihnen zeigen.“", "Le soir, il pleut de nouveau. On frappe à la porte : trois courts, un long. Oratio ouvre. Devant lui se tient M. Berger, trempé et fatigué, mais droit comme un soldat. « **Pouvez**-vous venir avec moi ? », demande-t-il. « Je **dois** vous montrer quelque chose. Et je **n'ai le droit** de le montrer qu'à vous. »"],
      ["Im Keller steht Berger vor dem Sicherungskasten. „Das Licht ist kaputt. Ich **kann** nicht mehr gut sehen, und meine Hände **wollen** nicht mehr. Aber Sie – Sie sind Elektroniker, nicht wahr?“ – „Noch nicht ganz“, sagt Oratio. „Aber ich **kann** das reparieren.“ Er **muss** vorsichtig sein: Der Kasten ist sehr alt. Nach zehn Minuten geht das Licht an. Berger nickt und lächelt.", "Dans la cave, Berger se tient devant la boîte à fusibles. « La lumière est en panne. Je ne **peux** plus bien voir, et mes mains ne **veulent** plus. Mais vous – vous êtes électronicien, n'est-ce pas ? » – « Pas tout à fait encore », dit Oratio. « Mais je **peux** réparer ça. » Il **doit** faire attention : la boîte est très ancienne. Au bout de dix minutes, la lumière s'allume. Berger acquiesce et sourit."],
      ["Jetzt sieht Oratio alles: einen kleinen Raum, ein altes Klavier, Stühle, Gläser, eine Tafel mit Wörtern in schöner Schrift: „**Café Nachtigall**“. „Hier hat Lisa gesungen“, sagt Berger. „In Schwabing. Aber der Raum im Keller war ihr Zimmer. Hier hat sie geübt. Sie **wollte** alles aufnehmen, jedes Lied. Ich **durfte** es nie hören.“ Seine Augen sind weit weg.", "Maintenant Oratio voit tout : une petite pièce, un vieux piano, des chaises, des verres, un tableau avec des mots en belle écriture : « **Café Nachtigall** ». « C'est ici que Lisa chantait », dit Berger. « À Schwabing. Mais la pièce à la cave était sa chambre. C'est ici qu'elle s'entraînait. Elle **voulait** tout enregistrer, chaque chanson. Je n'ai jamais **eu le droit** de l'écouter. »"],
      ["„Warum nicht?“, fragt Oratio. Berger schweigt lange. „Sie hat die Bänder hinter der Wand versteckt. Mit einem Geheimnis. Sie ist gestorben, bevor sie es mir sagen **konnte**. Ich suche seit dreißig Jahren. Der Schlüssel ist für die Tür – aber das Schloss ist **weg**.“ Er **will** die Bänder hören, einmal noch. „Das ist mein größter Wunsch.“", "« Pourquoi pas ? », demande Oratio. Berger se tait longtemps. « Elle a caché les bandes derrière le mur. Avec un secret. Elle est morte avant de **pouvoir** me le dire. Je cherche depuis trente ans. La clé est pour la porte – mais la serrure a **disparu**. » Il **veut** entendre les bandes, une dernière fois. « C'est mon plus grand souhait. »"],
      ["Als Oratio geht, hält Berger ihn am Ärmel fest. „Eine Sache noch. Sie **müssen** mir versprechen: Niemand darf davon erfahren. Niemand, bevor ich die Bänder habe. Auch nicht … Freunde.“ Er sagt das Wort mit einem seltsamen Ton. Oratio nickt langsam. Er denkt an einen roten Schal und an einen Brief von FALK Immobilien.", "Quand Oratio part, Berger le retient par la manche. « Encore une chose. Vous **devez** me promettre : personne ne doit en entendre parler. Personne, avant que j'aie les bandes. Pas même… des amis. » Il prononce le mot avec un ton étrange. Oratio acquiesce lentement. Il pense à une écharpe rouge et à une lettre de FALK Immobilien."]
    ], "→ Lisas Bänder sind hinter der Wand. Wer will sie auch haben? Und wen meint Berger mit „Freunde“?"),    p("Modalverben drücken Fähigkeit, Pflicht, Erlaubnis oder Wunsch aus. Sie stehen auf **Position 2**, das **zweite Verb** steht als **Infinitiv am Satzende**. Das ist die **Satzklammer**.", "Les verbes modaux expriment la capacité, l'obligation, la permission ou le souhait. Ils sont en **position 2**, le **second verbe** est à l'**infinitif en fin de phrase**. C'est la **parenthèse verbale**."),
    ex([["Ich **kann** gut Deutsch **sprechen**.", "Je sais bien parler allemand."], ["Du **musst** heute **arbeiten**.", "Tu dois travailler aujourd'hui."], ["Wir **wollen** morgen ins Kino **gehen**.", "Nous voulons aller au cinéma demain."]]),
    tb(["", "können", "müssen", "dürfen", "wollen", "sollen", "möchten"], [["ich", "kann", "muss", "darf", "will", "soll", "möchte"], ["du", "kannst", "musst", "darfst", "willst", "sollst", "möchtest"], ["er/sie/es", "kann", "muss", "darf", "will", "soll", "möchte"], ["wir", "können", "müssen", "dürfen", "wollen", "sollen", "möchten"], ["ihr", "könnt", "müsst", "dürft", "wollt", "sollt", "möchtet"], ["sie/Sie", "können", "müssen", "dürfen", "wollen", "sollen", "möchten"]]),
    warn("**ich** und **er/sie/es** haben die **gleiche Form** und **keine** Endung (ich kann, er kann). Und: **dürfen** ≠ „devoir“ (müssen)! Und **müssen** in der Verneinung: „Du **musst nicht** kommen“ = tu n'es pas **obligé** (nicht: verboten!). Verboten = „Du **darfst nicht** kommen.“", "**ich** et **er/sie/es** ont la **même forme**, sans terminaison. **müssen nicht** = « tu n'es pas obligé » ; interdit = **darf nicht**."),
    tb(["Verb", "Bedeutung", "Beispiel"], [["können", "pouvoir, savoir faire", "Ich kann schwimmen."], ["müssen", "devoir (obligation)", "Ich muss arbeiten."], ["dürfen", "avoir le droit", "Hier darf man nicht rauchen."], ["wollen", "vouloir (fort)", "Ich will nach Hause."], ["möchten", "vouloir / aimerais (poli)", "Ich möchte einen Kaffee."], ["sollen", "devoir (conseil / ordre d'un tiers)", "Du sollst mehr schlafen."]]),
    p("Wenn der Sinn klar ist, kann man den Infinitiv weglassen: „Ich muss **nach Hause**.“ (= nach Hause gehen). **Möchten** ist keine eigene Verbart, sondern eine Form von „mögen“, die man wie ein Modalverb benutzt.", "Quand le sens est clair, on peut omettre l'infinitif : « Ich muss **nach Hause**. » **Möchten** est une forme de « mögen » utilisée comme un modal."),
    ex([["Kannst du mir helfen? – Ja, gern.", "Peux-tu m'aider ? – Oui, volontiers."], ["Darf ich hier sitzen? – Ja, bitte.", "Puis-je m'asseoir ici ? – Oui, je vous en prie."], ["Wir müssen um acht Uhr aufstehen.", "Nous devons nous lever à huit heures."], ["Möchtest du einen Tee trinken?", "Voudrais-tu boire un thé ?"], ["Er will Arzt werden.", "Il veut devenir médecin."]]),
    h("Die sechs Modalverben erklärt", "Les six verbes modaux expliqués"),
    gl("", [
      ["können", ["**Fähigkeit** oder **Möglichkeit**: etwas können / etwas ist möglich.", "**Capacité** ou **possibilité** : savoir faire / c'est possible."], "Ich **kann** schwimmen.", "Je sais nager."],
      ["müssen", ["**Pflicht**, es geht nicht anders. Verneint („nicht müssen“) = nicht nötig, **nicht** verboten.", "**Obligation**. Négatif (« nicht müssen ») = pas nécessaire, **pas** interdit."], "Ich **muss** arbeiten. / Du **musst nicht** kommen.", "Je dois travailler. / Tu n'es pas obligé de venir."],
      ["dürfen", ["**Erlaubnis**. Verneint („nicht dürfen“) = **verboten**.", "**Permission**. Négatif (« nicht dürfen ») = **interdit**."], "Hier **darf** man nicht rauchen.", "Ici il est interdit de fumer."],
      ["wollen", ["Ein **starker Wunsch**, ein klarer Plan.", "Un **souhait fort**, un projet clair."], "Ich **will** Arzt werden.", "Je veux devenir médecin."],
      ["möchten", ["Ein **höflicher Wunsch** (Restaurant, Geschäft). Kommt von „mögen“.", "Un **souhait poli** (restaurant, magasin). Vient de « mögen »."], "Ich **möchte** einen Kaffee.", "Je voudrais un café."],
      ["sollen", ["Ein **Auftrag**, eine Empfehlung von jemand anderem.", "Un **ordre** ou une recommandation venant de quelqu'un d'autre."], "Du **sollst** mehr schlafen (sagt der Arzt).", "Tu dois dormir plus (dit le médecin)."]
    ]),
    D.krass([
      ["„Du musst nicht kommen“ heißt **nicht** „tu es nicht“, sondern „du brauchst es nicht“. Das Verbot sagt man mit **dürfen**: „Du darfst nicht kommen.“", "« Du musst nicht kommen » veut dire « tu n'es pas obligé » ; l'interdiction se dit avec **dürfen** : « Du darfst nicht kommen. »"],
      ["„Ich will einen Kaffee“ klingt sehr direkt, fast fordernd. Höflich: „Ich **möchte** einen Kaffee.“ Wer „will“ sagt, klingt wie ein Kind im Supermarkt.", "« Ich will einen Kaffee » est très direct. Poli : « Ich **möchte** einen Kaffee. »"],
      ["Bei Modalverben ist die **ich-Form gleich der er-Form**: ich kann – er kann, ich muss – er muss, ich will – er will. Kein -t! Das ist die Regel Nummer 1.", "Pour les verbes modaux **ich = er/sie/es** : ich kann – er kann. Pas de -t !"]
    ]),
    D.tief(["Vertiefung: Die sechs im Detail", "Approfondissement : les six en détail"], [
      ["**können** = Fähigkeit/Möglichkeit, **dürfen** = Erlaubnis, **müssen** = Notwendigkeit, **sollen** = Auftrag/Rat, **wollen** = Wunsch/Plan, **mögen** = Vorliebe (mit Nomen: „Ich mag Pizza.“).", "**können** = capacité, **dürfen** = permission, **müssen** = nécessité, **sollen** = ordre/conseil, **wollen** = désir, **mögen** = goût."],
      ["**möchte** ist eigentlich Konjunktiv II von mögen, wird aber wie ein eigenes Verb benutzt: ich möcht**e**, du möcht**est**, er möcht**e**.", "**möchte** est un subjonctif II de mögen, mais s'emploie comme un verbe propre."],
      ["Der Infinitiv geht ans Satzende: „Ich **kann** heute nicht **kommen**.“ In einer Frage bleibt das Modalverb vorn: „**Kannst** du mir **helfen**?“", "L'infinitif va à la fin : « Ich **kann** heute nicht **kommen**. »"],
      ["Mit **sollen** gibt man weiter, was ein anderer will: „Der Arzt sagt, ich **soll** mehr schlafen.“ Und „sollen“ kann auch freundlich fragen: „**Soll** ich das Fenster öffnen?“", "**sollen** rapporte ce qu'un autre veut. « **Soll** ich das Fenster öffnen ? » = voulez-vous que j'ouvre ?"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Berger bittet Oratio, den Sicherungskasten zu reparieren.", true, "Ja."),
      tf("Oratio kann den Sicherungskasten nicht reparieren.", false, "Falsch: „Ich **kann** das reparieren.“"),
      tf("Im Keller steht ein altes Klavier.", true, "Ja."),
      tf("Oratio soll Lena alles erzählen.", false, "Falsch: Er soll **niemandem** davon erzählen.")
    ]),
    xg("Welches Modalverb passt? (Wähle)", "Quel verbe modal convient ? (choisis)", [
      gc("Hier ___ man nicht rauchen. (verboten)", "darf", "Verboten → nicht dürfen."),
      gc("Ich ___ gut Klavier spielen. (Fähigkeit)", "kann", "Fähigkeit → können."),
      gc("Du ___ heute arbeiten. (Pflicht)", "musst", "Pflicht → müssen."),
      gc("Ich ___ einen Tee, bitte. (höflich im Café)", "möchte", "Höflicher Wunsch → möchte."),
      gc("Er ___ Arzt werden. (großer Wunsch)", "will", "Starker Wunsch → wollen.")
    ]),
    xg("Konjugiere selbst", "Conjugue toi-même", [
      gn("Du ___ (können) das.", "kannst", "du kannst."),
      gn("Wir ___ (müssen) gehen.", "müssen", "wir müssen."),
      gn("Ihr ___ (wollen) essen.", "wollt", "ihr wollt."),
      gn("Er ___ (dürfen) hier parken.", "darf", "er darf (keine Endung).")
    ]),
    xg("Satzklammer: Bau den Satz", "Parenthèse verbale : construis la phrase", [
      ord(["Ich", "kann", "gut", "Deutsch", "sprechen."], "Ich kann gut Deutsch sprechen."),
      ord(["Wir", "wollen", "morgen", "ins", "Kino", "gehen."], "Wir wollen morgen ins Kino gehen."),
      ord(["Darf", "ich", "hier", "sitzen?"], "Darf ich hier sitzen?"),
      ord(["Du", "musst", "heute", "nicht", "arbeiten."], "Du musst heute nicht arbeiten.")
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Er ___ gut schwimmen. (können, er)", "kann", "ich/er ohne Endung: er kann."),
      gn("Hier ___ man nicht rauchen. (Verbot: dürfen)", "darf", "Verbot = nicht dürfen."),
      ord(["Ich", "möchte", "einen", "Kaffee", "trinken."], "Ich möchte einen Kaffee trinken."),
      mc("Wie sagt man „tu n'es pas obligé de venir“?", ["Du darfst nicht kommen.", "Du musst nicht kommen.", "Du kannst nicht kommen."], 1, "nicht müssen = nicht nötig."),
      mc("Welche Bitte ist höflich?", ["Ich will ein Wasser.", "Ich möchte ein Wasser.", "Gib mir Wasser."], 1, "möchte = höflich.")
    ])
  ] });

D.add({ id: "a1-trennbar", lv: "A1", t: ["Trennbare Verben und Alltag", "Verbes séparables et vie quotidienne"], s: ["aufstehen, anrufen, einkaufen … – Präfix am Satzende. Tagesablauf.", "aufstehen, anrufen, einkaufen … – préfixe à la fin. Journée type."], k: "trennbare verben aufstehen anrufen einkaufen tagesablauf präfix verbes séparables routine quotidien",
  b: [
    p("**Ziel dieses Kapitels:** Du benutzt trennbare Verben: aufstehen, einkaufen, anrufen. Zuerst ein Samstag voller Ereignisse.", "**Objectif de ce chapitre :** tu utilises les verbes séparables : aufstehen, einkaufen, anrufen. D'abord un samedi plein d'événements."),
    story("Oratios Samstag", [
      ["Samstag ist Oratios freier Tag, aber er schläft nicht lange. Er hat einen Plan und eine Liste: **anrufen**, **einkaufen**, **abholen**, **aufräumen**. Vier Wörter. Zuerst **ruft** er seine Mutter **an**. Dann **kauft** er im Baumarkt **ein**: Schrauben, eine Lampe, Putzzeug. Es ist viel zu tun, aber heute **fängt** er mit dem Keller **an**.", "Le samedi est le jour libre d'Oratio, mais il ne dort pas longtemps. Il a un plan et une liste : **téléphoner**, **faire les courses**, **aller chercher**, **ranger**. Quatre mots. D'abord il **appelle** sa mère. Puis il **fait ses courses** au magasin de bricolage : vis, une lampe, de quoi nettoyer. Il y a beaucoup à faire, mais aujourd'hui il **commence** par la cave."],
      ["Um zehn **holt** er Tom an der Bäckerei **ab**. Tom **bringt** zwei Kaffee und eine Tüte mit Brezen **mit**. „Frühstück für Handwerker“, sagt er. Zusammen **räumen** sie den Kellerraum **auf**. Tom findet alte Noten, Oratio findet Gläser und ein Foto: Lisa, jung, vor dem Café Nachtigall. Sie lacht. Sie hat dunkle Augen und rote Lippen.", "À dix heures, il **passe prendre** Tom à la boulangerie. Tom **apporte** deux cafés et un sac de bretzels. « Petit-déjeuner pour bricoleurs », dit-il. Ensemble, ils **rangent** la pièce de la cave. Tom trouve de vieilles partitions, Oratio trouve des verres et une photo : Lisa, jeune, devant le café Nachtigall. Elle rit. Elle a des yeux sombres et des lèvres rouges."],
      ["Um elf Uhr kommt Lena. Sie hat Brötchen **mitgebracht** und fragt nicht, ob sie helfen darf. Sie **zieht** einfach die Jacke **aus** und **fängt an**, das Klavier zu putzen. Sie arbeitet ruhig, mit schnellen Händen. Oratio schaut ihr zu – ein bisschen zu oft. Tom sieht es. Er sagt nichts, aber er grinst in seine Tasse.", "À onze heures, Lena arrive. Elle a **apporté** des petits pains et ne demande pas si elle peut aider. Elle **enlève** simplement sa veste et **se met** à nettoyer le piano. Elle travaille calmement, avec des mains rapides. Oratio la regarde – un peu trop souvent. Tom le voit. Il ne dit rien, mais il sourit dans sa tasse."],
      ["Dann entdeckt Oratio hinter dem Regal etwas: eine kleine Tür, nicht größer als ein Fenster. Darauf sind Buchstaben, mit dem Messer geschnitten: „**L. & H.**“ Er will Lena fragen, aber sie ist weg. Ihr Telefon klingelt draußen im Hof. Oratio **macht** die Kellertür einen Spalt **auf**. Er hört Lenas Stimme, leise und schnell: „Ja … wir sind nah dran.“", "Puis Oratio découvre quelque chose derrière l'étagère : une petite porte, pas plus grande qu'une fenêtre. Dessus, des lettres gravées au couteau : « **L. & H.** » Il veut demander à Lena, mais elle est partie. Son téléphone sonne dehors, dans la cour. Oratio **entrouvre** la porte de la cave. Il entend la voix de Lena, basse et rapide : « Oui… on est près du but. »"],
      ["Dann: „Nein. Er weiß noch nichts.“ Pause. „Ich ruf dich heute Abend **zurück**.“ Sie legt auf. Oratio schließt die Tür, ganz leise. Als Lena hereinkommt, lächelt sie. „Alles gut?“ – „Alles gut“, sagt er. Er lügt zum ersten Mal in diesem Haus. Und es fühlt sich an wie ein kleiner Stein im Magen.", "Puis : « Non. Il ne sait encore rien. » Pause. « Je te **rappelle** ce soir. » Elle raccroche. Oratio referme la porte, très doucement. Quand Lena revient, elle sourit. « Tout va bien ? » – « Tout va bien », dit-il. Il ment pour la première fois dans cette maison. Et c'est comme un petit caillou dans l'estomac."]
    ], "→ „Er weiß noch nichts.“ Wer ist „er“? Oratio hat Angst vor der Antwort."),    p("Viele Verben haben eine **betonte Vorsilbe** (Präfix): **auf**stehen, **an**rufen, **ein**kaufen. Im Hauptsatz **trennt** sich das Präfix: das Verb steht auf Position 2, das Präfix am **Satzende**. Im Infinitiv und bei Modalverben bleibt das Verb zusammen.", "Beaucoup de verbes ont un **préfixe accentué** : **auf**stehen, **an**rufen, **ein**kaufen. Dans la principale le préfixe **se sépare** : le verbe en position 2, le préfixe à la **fin**. À l'infinitif et avec les modaux le verbe reste uni."),
    tb(["Infinitiv", "Hauptsatz", "mit Modalverb"], [["aufstehen", "Ich **stehe** um 7 Uhr **auf**.", "Ich muss um 7 Uhr **aufstehen**."], ["anrufen", "Er **ruft** mich **an**.", "Kannst du mich **anrufen**?"], ["einkaufen", "Wir **kaufen** heute **ein**.", "Ich will heute **einkaufen**."], ["fernsehen", "Sie **sieht** abends **fern**.", "Du darfst **fernsehen**."], ["mitkommen", "Kommst du **mit**?", "Willst du **mitkommen**?"], ["abfahren", "Der Zug **fährt** um 8 Uhr **ab**.", "Er soll um 8 Uhr **abfahren**."]]),
    p("Es gibt auch **untrennbare** Verben mit unbetonten Präfixen: **be-, ent-, er-, ge-, ver-, zer-, miss-**. Sie trennen sich nie: „Ich **verstehe** dich.“ „Er **bekommt** ein Geschenk.“", "Il y a aussi des verbes **inséparables** à préfixes non accentués : **be-, ent-, er-, ge-, ver-, zer-, miss-**. Ils ne se séparent jamais : « Ich **verstehe** dich. »"),
    warn("Bei der Frage „Ich **verstehe** nicht“ – **ver-** ist untrennbar! Aber „Ich **stehe** um 7 **auf**“ – **auf-** ist trennbar.", "« Ich **verstehe** nicht » – **ver-** est inséparable ! Mais « Ich **stehe** um 7 **auf** » – **auf-** est séparable."),
    voc("Trennbare Verben (A1)", [["aufstehen", "se lever"], ["anfangen / beginnen", "commencer"], ["einkaufen", "faire des courses"], ["anrufen", "téléphoner"], ["fernsehen", "regarder la télé"], ["mitkommen", "venir avec"], ["abfahren / ankommen", "partir / arriver"], ["aufräumen", "ranger"], ["einladen", "inviter"], ["zurückkommen", "revenir"], ["ausgehen", "sortir"], ["einsteigen / aussteigen", "monter / descendre"]]),
    h("Mein Tag", "Ma journée"),
    ex([["Ich stehe um sechs Uhr auf und frühstücke um sieben.", "Je me lève à six heures et prends mon petit-déjeuner à sept."], ["Um acht Uhr fahre ich zur Arbeit und komme um neun an.", "À huit heures je vais au travail et arrive à neuf."], ["Nach der Arbeit kaufe ich ein und koche das Abendessen.", "Après le travail je fais les courses et prépare le dîner."], ["Abends sehe ich fern oder lese ein Buch.", "Le soir je regarde la télé ou lis un livre."], ["Um 23 Uhr gehe ich ins Bett.", "À 23 h je vais au lit."]]),
    voc("Alltag", [["frühstücken", "prendre le petit-déjeuner"], ["zu Mittag essen", "déjeuner"], ["zu Abend essen", "dîner"], ["duschen", "prendre une douche"], ["arbeiten", "travailler"], ["Pause machen", "faire une pause"], ["ins Bett gehen", "aller au lit"], ["jeden Tag / oft / manchmal / nie", "chaque jour / souvent / parfois / jamais"]]),
    h("Die Regel in drei Schritten", "La règle en trois étapes"),
    ul([["**1. Hauptsatz:** Verb auf Position 2, Präfix am **Ende**: „Ich **stehe** um 8 Uhr **auf**.“", "**1. Principale :** verbe en position 2, préfixe à la **fin** : « Ich **stehe** um 8 Uhr **auf**. »"], ["**2. Mit Modalverb:** Das trennbare Verb steht **zusammen im Infinitiv am Ende**: „Ich muss um 8 Uhr **aufstehen**.“", "**2. Avec un modal :** le verbe séparable reste **uni à l'infinitif en fin de phrase** : « Ich muss um 8 Uhr **aufstehen**. »"], ["**3. Frage:** „**Stehst** du um 8 Uhr **auf**?“", "**3. Question :** « **Stehst** du um 8 Uhr **auf**? »"]]),
    D.krass([
      ["Der Unterschied zwischen **umfahren** (betont: **um**fahren = mit dem Auto umwerfen) und **umfahren** (betont: um**fah**ren = drum herum fahren) ist ein Klassiker: „Er **fährt** den Pfosten **um**.“ – „Er **umfährt** die Stadt.“", "La différence entre **umfahren** accentué sur **um** (renverser) et sur **fah** (contourner)."],
      ["Das Präfix steht am **Satzende**, das Verb auf Position 2: „Der Zug **fährt** um 8 Uhr **ab**.“ Wer abfährt, muss warten, bis der Satz fast zu Ende ist.", "Le préfixe est à la **fin**, le verbe en position 2 : « Der Zug **fährt** um 8 Uhr **ab**. »"],
      ["**Wiederholen** kann trennbar oder nicht sein: „Ich **hole** das Buch **wieder**.“ (zurückholen) – „Ich **wiederhole** die Regel.“ (nochmal sagen). Betonung und Trennung entscheiden.", "**wiederholen** peut être séparable ou non, selon l'accent."]
    ]),
    D.tief(["Vertiefung: Trennbar oder nicht?", "Approfondissement : séparable ou non ?"], [
      ["**Untrennbar** sind immer: **be-, ent-, er-, ge-, miss-, ver-, zer-**. „Ich **verstehe** dich.“ – nie „ich stehe dich ver“. Diese Präfixe sind **nie betont**.", "**Inséparables** toujours : **be-, ent-, er-, ge-, miss-, ver-, zer-**, jamais accentués."],
      ["Fast immer **trennbar**: **an-, auf-, aus-, ein-, mit-, vor-, zu-, ab-, fest-, her-, hin-, weg-, zurück-**. Sie sind **betont**: **auf**stehen, **ein**kaufen.", "Presque toujours **séparables** : **an-, auf-, aus-, ein-, mit-, vor-, zu-…** accentués."],
      ["Im Perfekt steht **-ge-** in der Mitte: **auf**ge**standen**, **ein**ge**kauft**. Mit **zu + Infinitiv**: **auf**zu**stehen**, **an**zu**rufen**.", "Au parfait **-ge-** se met au milieu : **auf**ge**standen**. Avec **zu** : **auf**zu**stehen**."],
      ["Im **Nebensatz** bleibt das Verb zusammen am Ende: „…, weil der Zug um acht **abfährt**.“ Mit Modalverb auch: „Ich muss früh **aufstehen**.“", "Dans la **subordonnée**, le verbe reste en un bloc à la fin."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio ruft zuerst seine Mutter an.", true, "Ja."),
      tf("Tom bringt Kaffee und Brezen mit.", true, "Ja."),
      tf("Lena putzt das Klavier.", true, "Ja."),
      tf("Oratio erzählt Lena, was er gehört hat.", false, "Falsch: „Alles gut“ – er **lügt**.")
    ]),
    xg("Wo steht das Präfix? (Wähle)", "Où est le préfixe ? (choisis)", [
      mc(["Was ist richtig?", "Qu'est-ce qui est correct ?"], ["Ich aufstehe um 7 Uhr.", "Ich stehe um 7 Uhr auf.", "Ich stehe auf um 7 Uhr.", "Ich auf stehe um 7 Uhr."], 1, "Präfix am **Ende**: stehe … auf."),
      mc(["Was ist richtig?", "Qu'est-ce qui est correct ?"], ["Ich muss um 7 Uhr aufstehen.", "Ich muss um 7 Uhr stehen auf.", "Ich stehe muss um 7 Uhr auf.", "Ich muss auf um 7 Uhr stehen."], 0, "Mit Modalverb: Infinitiv zusammen am Ende."),
      mc(["Welches Verb ist untrennbar?", "Quel verbe est inséparable ?"], ["anrufen", "verstehen", "einkaufen", "mitkommen"], 1, "ver- ist untrennbar: Ich **verstehe** dich."),
      mc(["„Kommst du ___?“", "« Kommst du ___ ? »"], ["an", "auf", "mit", "ab"], 2, "mitkommen → Kommst du **mit**?")
    ]),
    xg("Lücken: Wähle das Präfix", "Compléter : choisis le préfixe", [
      gc("Wir kaufen heute ___. (einkaufen)", "ein", "einkaufen → kaufen … ein."),
      gc("Der Zug fährt um acht Uhr ___. (abfahren)", "ab", "abfahren → fährt … ab."),
      gc("Er ruft mich jeden Tag ___. (anrufen)", "an", "anrufen → ruft … an."),
      gc("Sie sieht abends ___. (fernsehen)", "fern", "fernsehen → sieht … fern.")
    ]),
    xg("Bau den Satz", "Construis la phrase", [
      ord(["Ich", "stehe", "um", "sieben", "Uhr", "auf."], "Ich stehe um sieben Uhr auf."),
      ord(["Kannst", "du", "mich", "anrufen?"], "Kannst du mich anrufen?"),
      ord(["Wir", "kaufen", "heute", "ein."], "Wir kaufen heute ein."),
      ord(["Der", "Zug", "fährt", "um", "zehn", "ab."], "Der Zug fährt um zehn ab.")
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Ich ___ um 6 Uhr auf. (ich, Präsens)", "stehe", "Verb auf Position 2: Ich stehe um 6 Uhr auf."),
      gn("einkaufen → Ich habe gestern ___. (Partizip II)", "eingekauft", "ein + ge + kauft."),
      ord(["Der", "Zug", "fährt", "um", "acht", "ab."], "Der Zug fährt um acht ab."),
      mc("Welches Verb ist untrennbar?", ["ankommen", "verstehen", "einsteigen"], 1, "ver- ist immer untrennbar."),
      mc("Wie bildet man das Partizip II von „anrufen“?", ["geanrufen", "angerufen", "angerufet"], 1, "an + ge + rufen.")
    ])
  ] });

D.add({ id: "a1-imperativ", lv: "A1", t: ["Imperativ und höfliche Bitten", "Impératif et demandes polies"], s: ["Befehle, Bitten, Tipps – du, ihr, Sie – und höfliche Redewendungen.", "Ordres, demandes, conseils – du, ihr, Sie – et formules de politesse."], k: "imperativ befehl bitte höflich kommen sie impératif ordre demande politesse",
  b: [
    p("**Ziel dieses Kapitels:** Du gibst Befehle und Bitten (Imperativ): Kommen Sie! Komm! Seid leise! Zuerst ein Notfall im Treppenhaus.", "**Objectif de ce chapitre :** tu donnes des ordres et des demandes (impératif) : Kommen Sie ! Komm ! Seid leise ! D'abord une urgence dans l'escalier."),
    story("Herr Berger im Treppenhaus", [
      ["Die Nacht war ruhig – zu ruhig. Oratio hat kaum geschlafen. Jetzt sitzt er in der Küche und trinkt seinen ersten Kaffee. Es ist Montag, kurz vor acht. Er will gerade zur Arbeit gehen, da hört er einen Schrei. Dann einen schweren Schlag im Treppenhaus.", "La nuit a été calme – trop calme. Oratio a à peine dormi. Maintenant il est assis dans la cuisine et boit son premier café. C'est lundi, un peu avant huit heures. Il s'apprête à partir au travail quand il entend un cri. Puis un coup sourd dans la cage d'escalier."],
      ["Oratio rennt hinaus. Auf den Stufen liegt Herr Berger, grau im Gesicht, die Hand auf der Brust. Von oben kommt jemand die Treppe herunter, zwei Stufen auf einmal: Lena. „**Rufen Sie** den Notarzt!“, ruft sie. „**Schnell!** Die Nummer ist 112.“ Oratio holt sein Handy. Seine Finger wollen nicht. Er tippt falsch. Noch einmal.", "Oratio se précipite dehors. Sur les marches gît M. Berger, le visage gris, la main sur la poitrine. D'en haut, quelqu'un descend l'escalier quatre à quatre : Lena. « **Appelez** le médecin d'urgence ! », crie-t-elle. « **Vite !** Le numéro est le 112. » Oratio prend son téléphone. Ses doigts ne veulent pas. Il se trompe. Encore une fois."],
      ["Lena kniet neben dem alten Mann. „**Bleiben Sie ruhig**, Herr Berger. **Atmen Sie** langsam. **Halten Sie** meine Hand.“ Berger macht die Augen auf. Er sieht Lena an – lange, sehr lange. Etwas in seinem Gesicht verändert sich. Dann dreht er den Kopf zu Oratio. „**Kommen Sie** her“, flüstert er. „**Hören Sie** mir zu.“", "Lena s'agenouille près du vieil homme. « **Restez calme**, monsieur Berger. **Respirez** lentement. **Tenez** ma main. » Berger ouvre les yeux. Il regarde Lena – longtemps, très longtemps. Quelque chose change sur son visage. Puis il tourne la tête vers Oratio. « **Venez** ici », murmure-t-il. « **Écoutez**-moi. »"],
      ["Oratio beugt sich über ihn. Berger spricht so leise, dass nur er es hört: „Der Keller … die kleine Tür … Lisas Stimme …“ Er schluckt. „**Vertrauen Sie** …“ Seine Augen gehen zu Lena. Zu der Hand, die seine Hand hält. „**Vertrauen Sie** … nicht …“ Der Satz bricht ab. Draußen heult die Sirene.", "Oratio se penche sur lui. Berger parle si bas que lui seul l'entend : « La cave… la petite porte… la voix de Lisa… » Il avale sa salive. « **Faites confiance**… » Ses yeux vont vers Lena. Vers la main qui tient la sienne. « **Faites confiance**… pas… » La phrase s'interrompt. Dehors, la sirène hurle."],
      ["Die Sanitäter tragen Berger die Treppe hinunter. Tom kommt aus der Bäckerei gelaufen, ganz weiß vom Mehl. „**Geht** mit! **Lasst** ihn nicht allein!“ Lena steigt in den Krankenwagen. Oratio steht im Regen. Er hat nur einen Satz im Kopf. Vertrauen Sie – nicht. Nicht wem? Dem Arzt? Dem Haus? Oder der Frau, die gerade mit Herrn Berger in die Klinik fährt?", "Les ambulanciers descendent Berger par l'escalier. Tom accourt de la boulangerie, tout blanc de farine. « **Allez**-y avec lui ! **Ne** le **laissez** pas seul ! » Lena monte dans l'ambulance. Oratio reste sous la pluie. Il n'a qu'une phrase en tête. Faites confiance – pas. Pas à qui ? Au médecin ? À la maison ? Ou à la femme qui part à la clinique avec M. Berger ?"]
    ], "→ „Vertrauen Sie … nicht …“ – Berger hat Lena angesehen. Meint er sie?"),    p("Der Imperativ hat drei Formen: **du**, **ihr**, **Sie**. Bei **du** nimmst du den Stamm (ohne „-st“), bei **ihr** die ihr-Form, bei **Sie** die Sie-Form mit „Sie“ **nach** dem Verb.", "L'impératif a trois formes : **du**, **ihr**, **Sie**. Pour **du** on prend le radical (sans « -st »), pour **ihr** la forme de « ihr », pour **Sie** la forme de « Sie » avec « Sie » **après** le verbe."),
    tb(["Infinitiv", "du", "ihr", "Sie"], [["kommen", "Komm!", "Kommt!", "Kommen Sie!"], ["warten", "Warte!", "Wartet!", "Warten Sie!"], ["lesen", "**Lies!**", "Lest!", "Lesen Sie!"], ["fahren", "Fahr!", "Fahrt!", "Fahren Sie!"], ["sprechen", "**Sprich!**", "Sprecht!", "Sprechen Sie!"], ["nehmen", "**Nimm!**", "Nehmt!", "Nehmen Sie!"], ["sein", "**Sei** ruhig!", "**Seid** ruhig!", "**Seien Sie** ruhig!"], ["aufstehen", "Steh auf!", "Steht auf!", "Stehen Sie auf!"]]),
    warn("Verben mit **e → i / ie** (lesen, sprechen, nehmen) behalten den Vokalwechsel im Imperativ du (Lies! Sprich!). **a → ä** fällt weg: Fahr! (nicht „Fähr“).", "Les verbes en **e → i / ie** gardent le changement à l'impératif (Lies ! Sprich !). **a → ä** disparaît : Fahr ! (pas « Fähr »)."),
    ex([["Entschuldigung, können Sie mir helfen?", "Excusez-moi, pouvez-vous m'aider ?"], ["Sprechen Sie bitte langsamer.", "Parlez plus lentement, s'il vous plaît."], ["Komm schnell! Wir sind spät dran.", "Viens vite ! Nous sommes en retard."], ["Macht bitte die Tür zu!", "Fermez la porte, s'il vous plaît !"], ["Setzen Sie sich bitte.", "Asseyez-vous, je vous prie."]]),
    h("Höflich sein", "Être poli"),
    voc("Nützliche Sätze", [["Bitte. / Bitte schön. / Gern geschehen.", "S'il vous plaît / Voilà / Avec plaisir"], ["Danke schön! / Vielen Dank!", "Merci beaucoup !"], ["Entschuldigung! / Verzeihung!", "Excusez-moi !"], ["Es tut mir leid.", "Je suis désolé(e)."], ["Wie bitte?", "Comment ? / Pardon ?"], ["Können Sie das wiederholen?", "Pouvez-vous répéter ?"], ["Ich verstehe nicht.", "Je ne comprends pas."], ["Sprechen Sie Englisch / Französisch?", "Parlez-vous anglais / français ?"], ["Was bedeutet das?", "Qu'est-ce que ça signifie ?"], ["Wie sagt man … auf Deutsch?", "Comment dit-on … en allemand ?"], ["Kein Problem! / Macht nichts.", "Pas de problème ! / Ce n'est pas grave."]]),
    dlg("Dialog: Nach dem Weg fragen", [["Tourist", "Entschuldigung, wo ist der Bahnhof?", "Excusez-moi, où est la gare ?"], ["Passant", "Gehen Sie geradeaus, dann nehmen Sie die zweite Straße rechts.", "Allez tout droit, puis prenez la deuxième rue à droite."], ["Tourist", "Ist es weit?", "Est-ce loin ?"], ["Passant", "Nein, nur fünf Minuten zu Fuß.", "Non, seulement cinq minutes à pied."]]),
    voc("Richtungen", [["geradeaus", "tout droit"], ["links / rechts", "à gauche / à droite"], ["an der Ampel", "au feu"], ["die erste / zweite Straße", "la première / deuxième rue"], ["die Kreuzung", "le carrefour"], ["neben / gegenüber / hinter", "à côté de / en face de / derrière"]]),
    h("Drei Personen, drei Formen", "Trois personnes, trois formes"),
    gl("", [
      ["du-Form", ["Verb-Stamm ohne -st, oft ohne -e: **Komm!** **Lies!** **Sprich!** (Vokalwechsel e→i/ie bleibt, a→ä fällt weg).", "Radical sans -st, souvent sans -e : **Komm !** **Lies !** **Sprich !** (e→i/ie reste, a→ä disparaît)."], "**Komm** schnell!", "Viens vite !"],
      ["ihr-Form", ["Wie das normale ihr-Verb, ohne „ihr“: **Kommt!** **Lest!**", "Comme le verbe normal à ihr, sans « ihr » : **Kommt !** **Lest !**"], "**Kommt** bitte!", "Venez, s'il vous plaît !"],
      ["Sie-Form", ["Das Verb **vor** „Sie“: **Kommen Sie!** Die höfliche Form.", "Le verbe **avant** « Sie » : **Kommen Sie !** La forme polie."], "**Setzen Sie sich** bitte.", "Asseyez-vous, s'il vous plaît."]
    ]),
    D.krass([
      ["Der Imperativ hat nur **drei** (eigentlich vier) Formen: **du** (komm!), **ihr** (kommt!), **Sie** (kommen Sie!) und „wir“ (kommen wir!). Alles andere gibt es nicht.", "L'impératif a trois formes : **du**, **ihr**, **Sie** (et « wir »)."],
      ["Auf Schildern benutzt man oft den **Infinitiv** statt Imperativ: „Bitte nicht **stören**“, „**Einsteigen** bitte!“, „Nicht **berühren**“. Das klingt offiziell, aber nicht unhöflich.", "Sur les panneaux on utilise souvent l'**infinitif**."],
      ["Der Imperativ von „sein“ ist unregelmäßig: **Sei** ruhig! **Seid** ruhig! **Seien** Sie ruhig! – nicht „bist“.", "L'impératif de « sein » est irrégulier : **Sei** ruhig !"]
    ]),
    D.tief(["Vertiefung: Imperativ-Formen ohne Fehler", "Approfondissement : formes de l'impératif"], [
      ["**du**-Form: Verb-Stamm ohne -st: **Komm!**, **Geh!**. Stamm auf -t/-d/-ig: oft **-e**: **Arbeite!**, **Warte!**, **Entschuldige!**.", "Forme **du** : radical sans -st : **Komm !**. Radicaux en -t/-d : souvent **-e**."],
      ["Vokalwechsel e → i/ie **bleibt**: **Sprich!**, **Lies!**, **Gib!**, **Nimm!**. Aber a → ä wechselt **nicht**: **Fahr!**, **Schlaf!** (nicht „Fähr!“).", "Le changement e → i/ie **reste** ; a → ä **ne** reste **pas**."],
      ["**Sie**-Form: Verb + Sie: **Kommen Sie!** **Rufen Sie mich an!** (trennbar: Präfix ans Ende).", "Forme **Sie** : verbe + Sie."],
      ["**Reflexiv:** „Setz **dich**!“, „Setzt **euch**!“, „Setzen Sie **sich**!“. Vergiss das Reflexivpronomen nie.", "**Réfléchi :** « Setz **dich** ! »"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Herr Berger liegt auf der Treppe.", true, "Ja."),
      tf("Die Nummer vom Notarzt ist 112.", true, "Ja."),
      tf("Berger sagt: „Vertrauen Sie Lena.“", false, "Falsch: „Vertrauen Sie … **nicht** …“"),
      tf("Lena fährt im Krankenwagen mit.", true, "Ja.")
    ]),
    xg("Welche Form ist richtig? (Wähle)", "Quelle forme est correcte ? (choisis)", [
      mc(["Du sprichst zu einem Freund: „___ bitte langsamer!“", "Tu parles à un ami : « ___ bitte langsamer ! »"], ["Sprechen Sie", "Sprich", "Sprecht", "Sprechst"], 1, "du → Sprich (e→i bleibt)."),
      mc(["Du sprichst zu deiner Chefin: „___ bitte Platz!“", "Tu parles à ta cheffe : « ___ bitte Platz ! »"], ["Nehmt", "Nimm", "Nehmen Sie", "Nehm"], 2, "höflich → Nehmen Sie."),
      mc(["Du sprichst zu drei Kindern: „___ leise!“", "Tu parles à trois enfants : « ___ leise ! »"], ["Sei", "Seid", "Sind", "Seien Sie"], 1, "ihr → Seid."),
      mc(["Was ist die du-Form von fahren?", "Quelle est la forme du de fahren ?"], ["Fähr!", "Fahr!", "Fährst!", "Fahre!"], 1, "a→ä fällt im Imperativ weg: Fahr!")
    ]),
    xg("Schreib selbst den Imperativ", "Écris toi-même l'impératif", [
      gn("(lesen, du) ___ das Buch!", "Lies", "lesen → Lies!"),
      gn("(warten, Sie) ___ ___ bitte!", ["Warten", "Sie"], "Sie-Form: Warten Sie!"),
      gn("(kommen, ihr) ___ schnell!", "Kommt", "ihr → Kommt!")
    ]),
    xg("Bau den Satz", "Construis la phrase", [
      ord(["Setzen", "Sie", "sich", "bitte."], "Setzen Sie sich bitte."),
      ord(["Sprechen", "Sie", "bitte", "langsamer."], "Sprechen Sie bitte langsamer."),
      ord(["Macht", "bitte", "die", "Tür", "zu!"], "Macht bitte die Tür zu!")
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Sprechen → ___ bitte langsamer! (du)", "Sprich", "e → i bleibt im Imperativ."),
      gn("fahren → ___ vorsichtig! (du)", "Fahr", "Kein Umlaut im Imperativ: Fahr."),
      gn("sein → ___ bitte leise! (du)", "Sei", "sein → sei."),
      mc("Welche Form ist höflich?", ["Kommt herein!", "Kommen Sie herein!", "Komm herein!"], 1, "Sie-Form."),
      mc("Wie sagt man auf einem Schild: „Ne pas déranger“?", ["Nicht stören", "Nicht gestört",  "Nicht zu stören"], 0, "Auf Schildern: Infinitiv.")
    ])
  ] });

D.add({ id: "a1-praep", lv: "A1", t: ["Wichtige Präpositionen: Ort, Zeit, Richtung", "Prépositions importantes : lieu, temps, direction"], s: ["in, an, auf, um, nach, zu, aus, bei, von, mit – die ersten Präpositionen.", "in, an, auf, um, nach, zu, aus, bei, von, mit – premières prépositions."], k: "präpositionen in an auf um nach zu aus bei von mit zeit ort richtung prépositions lieu temps direction",
  b: [
    p("**Ziel dieses Kapitels:** Du lernst Präpositionen für Ort, Richtung und Zeit: in, an, auf, mit, nach, zu, seit, vor. Zuerst ein Ausflug an einen See.", "**Objectif de ce chapitre :** tu apprends les prépositions de lieu, direction et temps : in, an, auf, mit, nach, zu, seit, vor. D'abord une excursion à un lac."),
    story("Ein Ausflug an den See", [
      ["Eine Woche später. Der Zug **nach** Starnberg ist voll. Draußen ziehen Felder und Wälder vorbei, auf den Dächern liegt Schnee. Berger geht es besser, die Ärzte sagen: **in** zwei Wochen darf er **nach** Hause. Er hat gebeten: „Schauen Sie **am** See nach. **Im** Bootshaus. Mehr sage ich nicht.“ Also fahren sie. Oratio und Lena, allein.", "Une semaine plus tard. Le train **pour** Starnberg est plein. Dehors défilent champs et forêts, de la neige sur les toits. Berger va mieux, les médecins disent : **dans** deux semaines, il pourra rentrer **à** la maison. Il a demandé : « Allez voir **au** lac. **Dans** le hangar à bateaux. Je n'en dis pas plus. » Alors ils partent. Oratio et Lena, seuls."],
      ["Sie sprechen **über** Kleinigkeiten: Brezen, Wetter, das schlechte Bahn-Wifi. Aber zwischen den Wörtern ist etwas Neues. Lena sitzt **neben** ihm, ihre Schulter fast **an** seiner. Wenn der Zug fährt, berührt sie ihn. Beide tun so, als merken sie nichts. Oratio schaut **aus** dem Fenster, **auf** die weiße Landschaft, und denkt: Ich sollte wütend sein. Warum bin ich es nicht?", "Ils parlent **de** petites choses : bretzels, météo, le mauvais wifi du train. Mais entre les mots il y a quelque chose de nouveau. Lena est assise **à côté de** lui, son épaule presque **contre** la sienne. Quand le train roule, elle le touche. Tous deux font comme s'ils ne remarquaient rien. Oratio regarde **par** la fenêtre, **le** paysage blanc, et pense : je devrais être en colère. Pourquoi ne le suis-je pas ?"],
      ["Das Bootshaus steht **am** Ufer, **hinter** hohen Bäumen, **neben** einer alten Brücke. Das Holz ist grau und nass. **Über** der Tür hängt ein Schild, halb unter Schnee. Oratio wischt es mit dem Ärmel ab. Dann liest er: „**Nachtigall – Lisa & Hans – Konrad Falk – 1984.**“ Lena steht hinter ihm. Er hört, wie sie den Atem anhält.", "Le hangar à bateaux se trouve **au** bord du lac, **derrière** de grands arbres, **à côté d'**un vieux pont. Le bois est gris et mouillé. **Au-dessus de** la porte pend un panneau, à moitié sous la neige. Oratio l'essuie avec sa manche. Puis il lit : « **Nachtigall – Lisa & Hans – Konrad Falk – 1984.** » Lena se tient derrière lui. Il l'entend retenir son souffle."],
      ["„Falk“, sagt Oratio. „Wie die Firma. Wie der Brief.“ – „Das ist ein häufiger Name“, sagt Lena schnell. Zu schnell. Dann setzt sie sich **auf** den Steg, die Füße **über** dem dunklen Wasser. Oratio setzt sich neben sie. Der See ist still, der Himmel grau. Sie schweigen lange. Schnee fällt **auf** ihre Haare und auf seine Hände. Zum ersten Mal ist das Schweigen nicht schwer.", "« Falk », dit Oratio. « Comme l'entreprise. Comme la lettre. » – « C'est un nom courant », dit Lena vite. Trop vite. Puis elle s'assoit **sur** la jetée, les pieds **au-dessus de** l'eau sombre. Oratio s'assoit à côté d'elle. Le lac est calme, le ciel gris. Ils se taisent longtemps. La neige tombe **sur** ses cheveux et sur ses mains à lui. Pour la première fois, le silence n'est pas lourd."],
      ["„Oratio“, sagt Lena plötzlich. Ihre Stimme zittert. „Ich muss dir etwas sagen.“ Er dreht sich zu ihr. Ihre Gesichter sind sehr nah. Er sieht, wie sie den Mund öffnet. Ihre Augen sind voll Angst. Eine lange Sekunde. Dann schüttelt sie den Kopf. „Ach … nichts. Es ist so kalt.“ Sie steht auf. Er bleibt noch sitzen. Er weiß: Es war nicht nichts.", "« Oratio », dit soudain Lena. Sa voix tremble. « Je dois te dire quelque chose. » Il se tourne vers elle. Leurs visages sont très proches. Il voit qu'elle ouvre la bouche. Ses yeux sont pleins de peur. Une longue seconde. Puis elle secoue la tête. « Ah… rien. Il fait si froid. » Elle se lève. Lui reste encore assis. Il sait : ce n'était pas rien."]
    ], "→ „Ich muss dir etwas sagen.“ Was wollte Lena sagen? Und wer ist Konrad Falk?"),    p("Präpositionen verlangen einen **Kasus**. Am Anfang lernst du sie am besten **in festen Wendungen**. Hier die wichtigsten für A1:", "Les prépositions exigent un **cas**. Au début, apprends-les surtout dans des **expressions toutes faites**. Voici les plus importantes pour A1 :"),
    h("Zeit", "Temps"),
    tb(["Präposition", "Gebrauch", "Beispiel"], [["**um**", "genaue Uhrzeit", "um 8 Uhr, um halb zehn"], ["**am**", "Tage, Tageszeiten, Datum", "am Montag, am Morgen, am 3. Mai"], ["**im**", "Monate, Jahreszeiten, Jahre", "im Mai, im Sommer, im Jahr 2025"], ["**von … bis**", "Zeitraum", "von 9 bis 17 Uhr"], ["**ab**", "ab dem Anfang", "ab Montag"], ["**vor / nach**", "avant / après", "vor dem Essen, nach der Arbeit"], ["**seit**", "depuis (+ Dativ)", "seit einem Jahr"]]),
    h("Ort: wo? – woher? – wohin?", "Lieu : où ? – d'où ? – vers où ?"),
    tb(["wo? (Ort)", "woher? (Herkunft)", "wohin? (Richtung)"], [["in der Stadt, in Berlin", "aus der Stadt, aus Berlin", "in die Stadt, nach Berlin"], ["bei dem Arzt (beim Arzt)", "vom Arzt", "zum Arzt"], ["bei Anna / zu Hause", "von Anna", "zu Anna / nach Hause"], ["auf dem Markt", "vom Markt", "auf den Markt"], ["an der Bushaltestelle", "von der Bushaltestelle", "an die Bushaltestelle"]]),
    p("Faustregeln: **Städte und Länder ohne Artikel**: „in Paris“ → „aus Paris“ → „nach Paris“. Länder **mit** Artikel (die Schweiz, die USA): „in der Schweiz“ → „aus der Schweiz“ → „in die Schweiz“. **Zu Hause** (wo?) – **nach Hause** (wohin?). **zu** + Person/Institution (zum Arzt, zur Schule, zu Anna). **bei** + Person: „bei Anna“ (chez Anna).", "Règles pratiques : **villes et pays sans article** : « in Paris » → « aus Paris » → « nach Paris ». Pays **avec** article : « in der Schweiz » → « aus der Schweiz » → « in die Schweiz ». **Zu Hause** (où ?) – **nach Hause** (vers où ?). **zu** + personne/institution. **bei** + personne : « chez »."),
    tb(["Präposition", "Kasus", "Gebrauch", "Beispiel"], [["**aus**", "Dativ", "d'où, matière", "aus Frankreich, aus Holz"], ["**bei**", "Dativ", "chez, auprès de", "beim Arzt, bei Anna"], ["**mit**", "Dativ", "avec, moyen de transport", "mit dem Bus, mit dir"], ["**nach**", "Dativ", "après, vers (ville/pays)", "nach Paris, nach dem Essen"], ["**seit**", "Dativ", "depuis", "seit einem Monat"], ["**von**", "Dativ", "de, par", "von Anna, vom Bahnhof"], ["**zu**", "Dativ", "à, chez (direction)", "zur Schule, zum Arzt"], ["**für**", "Akkusativ", "pour", "für dich"], ["**ohne**", "Akkusativ", "sans", "ohne Zucker"], ["**durch**", "Akkusativ", "par, à travers", "durch den Park"], ["**gegen**", "Akkusativ", "contre, vers (temps)", "gegen die Wand, gegen 8 Uhr"], ["**um**", "Akkusativ", "autour de", "um die Ecke"]]),
    tip("Merke dir: **aus, bei, mit, nach, seit, von, zu** → immer **Dativ**. **für, ohne, durch, gegen, um** → immer **Akkusativ**. Mit dem Dativ beschäftigen wir uns in A2 ausführlich.", "Retiens : **aus, bei, mit, nach, seit, von, zu** → toujours le **datif**. **für, ohne, durch, gegen, um** → toujours l'**accusatif**. Nous étudions le datif en détail en A2."),
    ex([["Ich fahre mit dem Bus zur Arbeit.", "Je vais au travail en bus."], ["Wir gehen nach dem Essen spazieren.", "Nous allons nous promener après le repas."], ["Das Geschenk ist für dich.", "Le cadeau est pour toi."], ["Er kommt aus Spanien und wohnt seit zwei Jahren in Berlin.", "Il vient d'Espagne et habite à Berlin depuis deux ans."], ["Ich trinke Kaffee ohne Zucker.", "Je bois mon café sans sucre."]]),
    h("Verkehrsmittel", "Moyens de transport"),
    voc("Mit dem … / Mit der …", [["mit dem Auto / Bus / Zug / Fahrrad", "en voiture / bus / train / vélo"], ["mit der Bahn / U-Bahn / Straßenbahn", "en train / métro / tram"], ["zu Fuß gehen", "aller à pied"], ["mit dem Flugzeug fliegen", "prendre l'avion"]]),
    h("Eselsbrücke: wo? – woher? – wohin?", "Pour retenir : wo ? – woher ? – wohin ?"),
    p("**Wo?** → bin ich dort (in der Stadt). **Woher?** → komme ich von dort (aus der Stadt). **Wohin?** → gehe ich dorthin (in die Stadt). Nach „wo“ und „woher“ bleibt der Artikel oft im **Dativ**, bei „wohin“ ändert sich bei manchen Präpositionen der Fall (das lernst du in A2).", "**Wo ?** → je suis là-bas (in der Stadt). **Woher ?** → je viens de là-bas (aus der Stadt). **Wohin ?** → je vais là-bas (in die Stadt). Après « wo » et « woher » l'article reste souvent au **datif** ; pour « wohin » le cas change avec certaines prépositions (voir A2)."),
    D.krass([
      ["Du kannst im Deutschen „ins“, „im“, „am“, „zum“, „beim“, „vom“ sagen – das sind Verschmelzungen: **in dem → im**, **an dem → am**, **zu dem → zum**, **bei dem → beim**. Die lange Form klingt oft betont: „**In dem** Haus“ = in genau diesem.", "On peut fusionner : **in dem → im**, **zu dem → zum**… La forme longue insiste."],
      ["**zu Hause** (wo? – ohne Bewegung) vs. **nach Hause** (wohin?). „Ich bin zu Hause.“ – „Ich gehe nach Hause.“ Dieses Wort hat zwei Präpositionen für zwei Fragen.", "**zu Hause** (où ?) / **nach Hause** (vers où ?)."],
      ["Bei Ländern und Städten: **nach** (Berlin, Frankreich), aber **in die** Schweiz, **in die** Türkei, **in den** Iran – das sind Länder mit Artikel!", "Pour les pays/villes : **nach** ; mais **in die** Schweiz (pays avec article)."]
    ]),
    D.tief(["Vertiefung: Die Dativ-Präpositionen", "Approfondissement : les prépositions du datif"], [
      ["Immer Dativ: **aus, bei, mit, nach, seit, von, zu** (+ gegenüber). Merkspruch: „aus-bei-mit-nach-seit-von-zu – fährt der Dativ im Zug“. Also: **mit dem** Zug, **von der** Arbeit, **zu dem** Arzt.", "Toujours datif : **aus, bei, mit, nach, seit, von, zu**."],
      ["Immer Akkusativ: **durch, für, gegen, ohne, um**: **für den** Mann, **ohne die** Frau.", "Toujours accusatif : **durch, für, gegen, ohne, um**."],
      ["**Wechselpräpositionen** (an, auf, hinter, in, neben, über, unter, vor, zwischen): **wo?** → Dativ, **wohin?** → Akkusativ. „Ich bin **in der** Küche.“ – „Ich gehe **in die** Küche.“", "**Prépositions mixtes** : **wo ?** → datif, **wohin ?** → accusatif."],
      ["**auf** = oben auf einer Fläche (auf dem Tisch), **an** = an einer Fläche/Kante (an der Wand, am Meer), **in** = innerhalb (im Zimmer).", "**auf** = dessus ; **an** = contre/au bord ; **in** = à l'intérieur."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Sie fahren mit dem Zug nach Starnberg.", true, "Ja."),
      tf("Das Bootshaus steht mitten im Wald.", false, "Falsch: **am See**, hinter hohen Bäumen."),
      tf("Auf dem Schild steht auch der Name Konrad Falk.", true, "Ja."),
      tf("Lena erzählt Oratio alles.", false, "Falsch: „Ach … nichts.“")
    ]),
    xg("Welche Präposition? (Wähle)", "Quelle préposition ? (choisis)", [
      gc("Wir treffen uns ___ 8 Uhr.", "um", "Uhrzeit → um."),
      gc("Ich habe ___ Mai Geburtstag.", "im", "Monat → im."),
      gc("Er kommt ___ Spanien.", "aus", "Herkunft → aus."),
      gc("Wir fahren ___ Paris.", "nach", "Stadt, Richtung → nach."),
      gc("Wir fahren ___ dem Zug.", "mit", "Verkehrsmittel → mit.")
    ]),
    xg("wo – woher – wohin: Wähle", "wo – woher – wohin : choisis", [
      mc(["„Ich gehe ___ Arzt.“", "« Ich gehe ___ Arzt. »"], ["zum", "beim", "vom", "im"], 0, "Richtung zu einer Person: zum Arzt."),
      mc(["„Ich bin ___ Arzt.“", "« Ich bin ___ Arzt. »"], ["zum", "beim", "vom", "ins"], 1, "Ort bei einer Person: beim Arzt."),
      mc(["„Er kommt ___ Arzt.“", "« Er kommt ___ Arzt. »"], ["zum", "beim", "vom", "im"], 2, "Herkunft von einer Person: vom Arzt."),
      mc(["Wohin? Ich gehe ___ Hause.", "Wohin ? Ich gehe ___ Hause."], ["zu", "nach", "in", "an"], 1, "nach Hause (Richtung), zu Hause (Ort).")
    ]),
    xg("Schreib selbst die Präposition", "Écris toi-même la préposition", [
      gn("Der Kurs ist ___ Montag.", "am", "Wochentag → am."),
      gn("Ich wohne ___ Berlin.", "in", "Stadt → in."),
      gn("Er arbeitet ___ 9 ___ 17 Uhr.", ["von", "bis"], "Zeitraum → von … bis.")
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Ich fahre ___ dem Zug. (Dativ-Präposition: avec)", "mit", "mit + Dativ."),
      gn("Das Geschenk ist ___ dich. (Akkusativ: pour)", "für", "für + Akkusativ."),
      mc("Ich gehe ___ Küche.", ["in der", "in die", "in den"], 1, "wohin? → in die (Akkusativ)."),
      mc("Ich bin ___ Küche.", ["in der", "in die", "in das"], 0, "wo? → in der (Dativ)."),
      mc("Im Sommer fahre ich ___ Frankreich.", ["in", "nach", "zu"], 1, "Länder ohne Artikel: nach.")
    ])
  ] });

D.add({ id: "a1-essen", lv: "A1", t: ["Essen, Einkaufen und Restaurant", "Manger, faire les courses et restaurant"], s: ["Lebensmittel, Mengen, Preise, im Geschäft und im Restaurant bestellen.", "Aliments, quantités, prix, commander au magasin et au restaurant."], k: "essen trinken einkaufen restaurant lebensmittel preise mengen bestellen nourriture courses repas boisson",
  b: [
    p("**Ziel dieses Kapitels:** Du bestellst Essen und Trinken und bezahlst im Restaurant. Zuerst ein Abendessen mit einer unerwarteten Begegnung.", "**Objectif de ce chapitre :** tu commandes à manger et à boire et tu paies au restaurant. D'abord un dîner avec une rencontre inattendue."),
    story("Abendessen im „Linde“", [
      ["Es ist schon dunkel, als sie in München aus dem Zug steigen. Alle haben **Hunger**. In Haidhausen leuchtet ein warmes Licht: das Wirtshaus „Zur Linde“. Tom wartet schon dort, mit einem Tisch **für vier** und einem Blumenstrauß für Berger, der im Krankenhaus liegt. „Berger kann nicht kommen, also essen wir **für ihn** mit“, sagt er.", "Il fait déjà nuit quand ils descendent du train à Munich. Tous ont **faim**. À Haidhausen brille une lumière chaleureuse : l'auberge « Zur Linde ». Tom y attend déjà, avec une table **pour quatre** et un bouquet pour Berger, qui est à l'hôpital. « Berger ne peut pas venir, alors on mange **pour lui** », dit-il."],
      ["Der Kellner bringt die Speisekarte. „Was **möchten** Sie trinken?“ – „Ein **Wasser**, bitte“, sagt Oratio. „Und ich nehme **die Suppe** und **das Schnitzel mit Kartoffeln**.“ Lena liest lange. „Ich nehme nur **eine Gemüsesuppe**. Ich habe keinen Hunger.“ Tom schüttelt den Kopf. „Du hast **immer** keinen Hunger, wenn du nervös bist.“ Lena schaut weg.", "Le serveur apporte la carte. « Que **désirez**-vous boire ? » – « **De l'eau**, s'il vous plaît », dit Oratio. « Et je prends **la soupe** et **l'escalope avec des pommes de terre**. » Lena lit longtemps. « Je prends seulement **une soupe de légumes**. Je n'ai pas faim. » Tom secoue la tête. « Tu n'as **jamais** faim quand tu es nerveuse. » Lena détourne le regard."],
      ["Das Essen kommt. Die Suppe ist heiß, das Brot frisch, die Kerzen auf dem Tisch machen alle Gesichter weich. Tom erzählt von der Bäckerei, von einem Kunden mit einem Hund, der Brezen stiehlt. Lena lacht – wirklich. Oratio schaut sie an, und diesmal dreht er den Kopf nicht weg. Sie bemerkt es. Ihre Wangen werden rot. „**Was?**“, fragt sie leise. – „Nichts“, sagt er.", "Le repas arrive. La soupe est chaude, le pain frais, les bougies sur la table adoucissent tous les visages. Tom raconte la boulangerie, un client avec un chien qui vole des bretzels. Lena rit – vraiment. Oratio la regarde, et cette fois il ne détourne pas la tête. Elle le remarque. Ses joues deviennent rouges. « **Quoi ?** », demande-t-elle doucement. – « Rien », dit-il."],
      ["Er überlegt: Jetzt. Ich frage sie jetzt. Wer ist Konrad Falk? Warum der Brief? Er öffnet den Mund. Da vibriert Lenas Handy auf dem Tisch, mit dem Display nach oben. Nur ein Wort steht darauf, in großen Buchstaben: **FALK**. Lena nimmt das Telefon, schnell, und drückt den Anruf weg. „Falsche Nummer“, sagt sie. Ihr Lächeln klebt im Gesicht wie ein Pflaster.", "Il réfléchit : maintenant. Je lui demande maintenant. Qui est Konrad Falk ? Pourquoi la lettre ? Il ouvre la bouche. Alors le téléphone de Lena vibre sur la table, écran vers le haut. Un seul mot s'y trouve, en grandes lettres : **FALK**. Lena prend le téléphone, vite, et rejette l'appel. « Faux numéro », dit-elle. Son sourire colle à son visage comme un pansement."],
      ["Oratio sagt nichts. Er isst weiter. Die Suppe schmeckt nach nichts. Falk. Der Name auf dem Brief. Der Name am Bootshaus. Der Name auf dem Handy. Alles passt zusammen, und er wünscht sich, es wäre nicht so. Tom redet weiter, als sei nichts. Lena redet auch. Nur Oratio schweigt – und beobachtet, wie die Frau, die er vielleicht liebt, ihn belügt.", "Oratio ne dit rien. Il continue de manger. La soupe n'a goût de rien. Falk. Le nom sur la lettre. Le nom au hangar à bateaux. Le nom sur le téléphone. Tout concorde, et il voudrait que ce ne soit pas le cas. Tom continue de parler comme si de rien n'était. Lena aussi. Seul Oratio se tait – et observe la femme qu'il aime peut-être lui mentir."]
    ], "→ „Falsche Nummer“? Oratio hat den Namen auf dem Display gelesen: FALK."),    voc("Lebensmittel", [["das Brot / das Brötchen", "pain / petit pain"], ["die Butter", "beurre"], ["der Käse", "fromage"], ["die Wurst", "charcuterie / saucisse"], ["das Ei, die Eier", "œuf(s)"], ["die Milch", "lait"], ["das Wasser", "eau"], ["der Saft", "jus"], ["der Kaffee / der Tee", "café / thé"], ["das Fleisch", "viande"], ["der Fisch", "poisson"], ["das Gemüse", "légumes"], ["das Obst", "fruits"], ["der Apfel / die Banane / die Orange", "pomme / banane / orange"], ["die Kartoffel", "pomme de terre"], ["der Reis / die Nudeln", "riz / pâtes"], ["der Zucker / das Salz", "sucre / sel"], ["die Suppe / der Salat", "soupe / salade"], ["der Kuchen / die Torte", "gâteau / tarte"], ["das Bier / der Wein", "bière / vin"]]),
    voc("Mahlzeiten", [["das Frühstück", "petit-déjeuner"], ["das Mittagessen", "déjeuner"], ["das Abendessen / das Abendbrot", "dîner"], ["die Vorspeise / die Hauptspeise / der Nachtisch", "entrée / plat / dessert"]]),
    h("Mengen und Preise", "Quantités et prix"),
    tb(["Menge", "Beispiel"], [["ein Kilo (kg) / ein Pfund / 500 Gramm", "ein Kilo Äpfel"], ["ein Liter / eine Flasche", "eine Flasche Wasser"], ["eine Packung / eine Dose", "eine Packung Nudeln"], ["ein Stück / eine Scheibe / ein Glas / eine Tasse", "ein Stück Kuchen, eine Tasse Tee"], ["ein bisschen / viel / wenig / etwas", "etwas Zucker"]]),
    warn("Nach Mengenangaben steht **kein Artikel** und **kein „de“**: „ein Kilo Äpfel“ (un kilo **de** pommes), „eine Tasse Kaffee“ (une tasse **de** café).", "Après une indication de quantité : **pas d'article** et **pas de « de »** : « ein Kilo Äpfel », « eine Tasse Kaffee »."),
    p("Preise: **1,50 €** = „ein Euro fünfzig“. Das Komma ist ein Dezimalkomma. **2,99 €** = zwei Euro neunundneunzig. Man sagt oft „macht zwölf fünfzig“ für 12,50 €.", "Prix : **1,50 €** = « ein Euro fünfzig ». **2,99 €** = « zwei Euro neunundneunzig ». On dit souvent « zwölf fünfzig » pour 12,50 €."),
    dlg("Im Supermarkt", [["Verkäuferin", "Guten Tag! Was darf es sein?", "Bonjour ! Que désirez-vous ?"], ["Kunde", "Ich hätte gern ein Kilo Äpfel und ein Brot, bitte.", "Je voudrais un kilo de pommes et un pain, s'il vous plaît."], ["Verkäuferin", "Sonst noch etwas?", "Avec ceci ?"], ["Kunde", "Nein, danke. Das ist alles. Was kostet das?", "Non merci. C'est tout. Combien ça coûte ?"], ["Verkäuferin", "Das macht vier Euro achtzig.", "Cela fait quatre euros quatre-vingts."]]),
    dlg("Im Restaurant", [["Kellner", "Guten Abend. Haben Sie reserviert?", "Bonsoir. Avez-vous réservé ?"], ["Gast", "Ja, auf den Namen Müller, für zwei Personen.", "Oui, au nom de Müller, pour deux personnes."], ["Kellner", "Hier ist die Speisekarte. Was möchten Sie trinken?", "Voici la carte. Que voulez-vous boire ?"], ["Gast", "Eine Cola und ein Mineralwasser, bitte.", "Un coca et une eau minérale, s'il vous plaît."], ["Gast", "Ich nehme das Schnitzel mit Pommes. – Ich nehme die Gemüsesuppe.", "Je prends l'escalope avec des frites. – Je prends la soupe de légumes."], ["Gast", "Zahlen, bitte! – Zusammen oder getrennt?", "L'addition, s'il vous plaît ! – Ensemble ou séparément ?"]]),
    tip("Trinkgeld: In Deutschland rundet man auf (5–10 %). Man sagt beim Bezahlen: „**Stimmt so.**“ (garder la monnaie).", "Pourboire : en Allemagne on arrondit (5–10 %). En payant on dit « **Stimmt so.** » (gardez la monnaie)."),
    voc("Nützliche Sätze", [["Ich hätte gern …", "Je voudrais …"], ["Ich nehme …", "Je prends …"], ["Was kostet das?", "Combien ça coûte ?"], ["Die Rechnung, bitte.", "L'addition, s'il vous plaît."], ["Guten Appetit!", "Bon appétit !"], ["Das schmeckt gut.", "C'est bon."], ["Ich bin Vegetarier / Vegetarierin.", "Je suis végétarien(ne)."], ["Ich bin allergisch gegen …", "Je suis allergique à …"]]),
    h("So bestellst du höflich", "Comment commander poliment"),
    gl("", [
      ["Ich möchte … / Ich hätte gern …", ["Höflich bestellen. „Hätte gern“ ist besonders freundlich.", "Commander poliment. « Hätte gern » est particulièrement aimable."], "**Ich hätte gern** ein Wasser.", "Je voudrais un verre d'eau."],
      ["Ich nehme …", ["Ich entscheide mich für …", "Je choisis …"], "**Ich nehme** das Schnitzel.", "Je prends l'escalope."],
      ["Die Rechnung, bitte! / Zahlen, bitte!", ["Zum Bezahlen. „Zusammen oder getrennt?“ ist die übliche Frage.", "Pour payer. « Zusammen oder getrennt ? » est la question habituelle."], "**Die Rechnung**, bitte!", "L'addition, s'il vous plaît !"],
      ["Das Trinkgeld", ["Man rundet auf oder gibt etwa 5–10 %. Man sagt: „Stimmt so.“", "On arrondit ou laisse 5–10 %. On dit : « Stimmt so. »"], "Zwölf Euro – **stimmt so!**", "Douze euros – gardez la monnaie !"]
    ]),
    D.krass([
      ["In Deutschland gibt es über **3.000** Brotsorten – die deutsche Brotkultur steht im bundesweiten Verzeichnis des Immateriellen Kulturerbes.", "Il existe plus de **3 000** sortes de pain en Allemagne – la culture du pain figure à l'inventaire national du patrimoine immatériel."],
      ["Der **Weißwurstäquator** trennt Bayern vom Rest: Nördlich der Main-Linie kennt man die weiße Wurst kaum. Traditionell isst man sie nur **vor 12 Uhr** – und ohne Pelle, mit süßem Senf und einer Breze.", "Le **Weißwurstäquator** sépare la Bavière du reste. Traditionnellement on les mange **avant midi**, avec moutarde douce et bretzel."],
      ["„**Mahlzeit!**“ wünscht man sich mittags im Büro – auch wenn gar niemand isst. Es ist ein Gruß, kein Befehl.", "« **Mahlzeit !** » se dit à midi au bureau – même si personne ne mange. C'est une salutation."]
    ]),
    D.tief(["Vertiefung: Im Restaurant und im Laden", "Approfondissement : au restaurant et au magasin"], [
      ["Höflich bestellen: „**Ich hätte gern** eine Suppe.“ – „**Ich nehme** das Schnitzel.“ Bezahlen: „**Zahlen, bitte!**“ Der Kellner fragt: „**Zusammen oder getrennt?**“", "Commander poliment : « **Ich hätte gern**… ». Payer : « **Zahlen, bitte !** » – « **Zusammen oder getrennt ?** »"],
      ["Trinkgeld: Man rundet auf, meist 5–10 %. Man sagt beim Bezahlen: „**Stimmt so.**“ oder nennt die Summe, die man insgesamt zahlen will: „Machen Sie 20.“", "Pourboire : on arrondit, 5 à 10 %. On dit « **Stimmt so** »."],
      ["Mengen: **ein Pfund** = 500 g, **ein Kilo** = 1000 g, **ein Liter**, **eine Flasche**, **eine Packung**. Nach Maßen steht **kein Plural**: „zwei **Kilo** Äpfel“, „drei **Glas** Wasser“.", "Quantités : **ein Pfund** = 500 g. Après une mesure, pas de pluriel : « zwei **Kilo** Äpfel »."],
      ["**Pfand:** Auf Flaschen und Dosen zahlt man 8 bis 25 Cent Pfand, die man am Automaten zurückbekommt. Das gehört zum Alltag wie das Brot.", "**Pfand** (consigne) : 8 à 25 cents sur les bouteilles et canettes, rendus au distributeur."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Das Wirtshaus heißt „Zur Linde“.", true, "Ja."),
      tf("Tom hat einen Tisch für zwei reserviert.", false, "Falsch: für **vier**."),
      tf("Lena nimmt nur eine Gemüsesuppe.", true, "Ja."),
      tf("Auf Lenas Handy steht der Name FALK.", true, "Ja.")
    ]),
    xg("Im Restaurant: Was passt? (Wähle)", "Au restaurant : qu'est-ce qui convient ? (choisis)", [
      mc(["Du willst höflich ein Wasser bestellen:", "Tu veux commander poliment une eau :"], ["Gib mir Wasser!", "Ich hätte gern ein Wasser.", "Wasser jetzt.", "Ich bin Wasser."], 1, "Höflich: hätte gern / möchte."),
      mc(["Du willst bezahlen:", "Tu veux payer :"], ["Die Rechnung, bitte!", "Ich nehme die Speisekarte.", "Guten Appetit!", "Prost!"], 0),
      mc(["„Ein Kilo ___ Äpfel“", "« Ein Kilo ___ Äpfel »"], ["von", "de", "–", "der"], 2, "Nach Mengenangaben kein Wort: ein Kilo Äpfel."),
      mc(["„Eine Tasse ___ “ – was ist richtig?", "« Eine Tasse ___ » – qu'est-ce qui est correct ?"], ["Kaffee", "von Kaffee", "des Kaffees", "den Kaffee"], 0, "Kein „de“: eine Tasse Kaffee.")
    ]),
    xg("Schreib selbst", "Écris toi-même", [
      gn("Ich ___ gern einen Kaffee. (Verb haben, höflich)", "hätte", "„Ich hätte gern“ = höfliche Bestellung."),
      gn("Zwei Euro fünfzig = zwei Euro ___", "fünfzig", "Preise sagt man ohne „Komma“."),
      gn("Die ___ , bitte! (zahlen)", "Rechnung", "Die Rechnung, bitte!")
    ]),
    xg("Ordne zu: Lebensmittel", "Associe : aliments", [
      mat([["der Apfel", ["Obst", "fruit"]], ["die Kartoffel", ["Gemüse", "légume"]], ["der Käse", ["Milchprodukt", "produit laitier"]], ["das Schnitzel", ["Fleisch", "viande"]], ["der Kaffee", ["Getränk", "boisson"]]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Ich ___ gern einen Kaffee. (höflich bestellen, Konjunktiv II von „haben“)", "hätte", "ich hätte gern = höflich bestellen."),
      gn("Zwei ___ Äpfel, bitte! (Maßeinheit, 1000 g, ohne Plural)", "Kilo", "Nach Maßeinheiten kein Plural."),
      mc("Der Kellner fragt „Zusammen oder getrennt?“. Er will wissen …", ["ob du zusammen isst", "ob ihr gemeinsam oder einzeln zahlt", "ob du drinnen oder draußen sitzt"], 1, "Rechnung teilen."),
      mc("Wie viel ist ein Pfund?", ["250 g", "500 g", "1000 g"], 1, "1 Pfund = 500 g."),
      mc("Man sagt „Mahlzeit!“ meistens …", ["zum Abschied am Abend", "mittags im Büro", "beim Frühstück zu Hause"], 1, "Mahlzeit = Mittagsgruß.")
    ])
  ] });

D.add({ id: "a1-wohnen", lv: "A1", t: ["Wohnen, Wetter und Farben", "Logement, météo et couleurs"], s: ["Zimmer, Möbel, Adjektive, Wetter und Farben im Alltag.", "Pièces, meubles, adjectifs, météo et couleurs du quotidien."], k: "wohnen zimmer möbel wetter farben adjektiv logement météo couleurs maison",
  b: [
    p("**Ziel dieses Kapitels:** Du beschreibst Wohnung, Zimmer und Wetter. Zuerst sucht Lena eine neue Wohnung – und findet sie im Haus von Oratio.", "**Objectif de ce chapitre :** tu décris un logement, les pièces et le temps. D'abord Lena cherche un nouvel appartement – et le trouve dans l'immeuble d'Oratio."),
    story("Die Dachwohnung", [
      ["Berger ist aus dem Krankenhaus zurück, dünner, aber mit klaren Augen. Er sitzt im Treppenhaus auf einem Stuhl wie ein Wächter. Als Oratio vorbeigeht, sagt er: „**Kommen Sie** heute Abend zu mir. Ich muss **mit Ihnen** sprechen.“ Oratio nickt. Er hat auch einiges zu fragen. Aber zuerst hört er Musik von oben, aus dem Dach.", "Berger est de retour de l'hôpital, plus maigre, mais le regard clair. Il est assis dans la cage d'escalier sur une chaise comme un gardien. Quand Oratio passe, il dit : « **Venez** chez moi ce soir. Je dois **vous** parler. » Oratio acquiesce. Lui aussi a des questions à poser. Mais d'abord il entend de la musique d'en haut, du toit."],
      ["Die Tür der Dachwohnung ist offen. Oratio geht hinauf und bleibt im Türrahmen stehen. Die Wohnung ist klein: **ein Zimmer**, **eine Küche**, **ein Bad**. Es gibt **einen Tisch**, **zwei Stühle**, **ein Sofa** und **ein großes Fenster**. Lena steht zwischen Kartons. „Hallo“, sagt sie. „Ich **ziehe** hier **ein**. Frau Schäfer hat mir **den Schlüssel** gegeben. **Die Wohnung** war lange leer.“", "La porte de l'appartement sous les toits est ouverte. Oratio monte et reste dans l'encadrement. L'appartement est petit : **une pièce**, **une cuisine**, **une salle de bains**. Il y a **une table**, **deux chaises**, **un canapé** et **une grande fenêtre**. Lena est entre les cartons. « Salut », dit-elle. « J'emménage ici. Mme Schäfer m'a donné **la clé**. **L'appartement** était vide depuis longtemps. »"],
      ["Oratio schaut sich um. Von hier oben sieht man in alle Wohnungen im Haus gegenüber. Er sieht sein eigenes Fenster im ersten Stock. Und plötzlich versteht er etwas. In seiner ersten Nacht, vor Wochen, hat dort oben jemand gestanden. Eine Frau. Er dreht sich um. „**Warst** du schon **einmal** hier?“ Lena schüttelt den Kopf. „Nein.“", "Oratio regarde autour de lui. D'ici, on voit dans tous les appartements de la maison d'en face. Il voit sa propre fenêtre au premier étage. Et soudain il comprend quelque chose. Lors de sa première nuit, il y a des semaines, quelqu'un se tenait ici. Une femme. Il se retourne. « **Es**-tu déjà venue ici ? » Lena secoue la tête. « Non. »"],
      ["Sie schaut ihn an, ohne zu blinzeln. Es ist eine gute Lüge, ruhig und klar. Aber ihre Hand liegt fest auf dem Fensterbrett, so fest, dass die Knöchel weiß sind. „Gute Nacht, Oratio“, sagt sie. Er geht die Treppe hinunter und weiß nicht, ob er wütend ist oder traurig. Oder etwas dazwischen, das noch keinen Namen hat.", "Elle le regarde sans ciller. C'est un bon mensonge, calme et clair. Mais sa main est posée fermement sur le rebord de la fenêtre, si fermement que ses phalanges sont blanches. « Bonne nuit, Oratio », dit-elle. Il descend l'escalier et ne sait pas s'il est en colère ou triste. Ou quelque chose entre les deux qui n'a pas encore de nom."],
      ["Bei Berger brennt nur eine kleine Lampe. Berger gibt ihm einen zweiten Schlüssel, noch älter als der erste. „Für die kleine Tür im Keller“, sagt er. „Morgen. Allein. Und Oratio …“ Er legt die Hand auf Oratios Arm. „**Lena soll nichts davon wissen.** Noch nicht. Sie ist nicht schlecht. Aber sie ist nicht frei.“ Oratio geht schlafen. Aus dem Dach über der Straße hört er leise Schritte. Auf und ab. Auf und ab.", "Chez Berger, seule une petite lampe brûle. Berger lui donne une deuxième clé, plus ancienne encore que la première. « Pour la petite porte de la cave », dit-il. « Demain. Seul. Et Oratio… » Il pose la main sur le bras d'Oratio. « **Lena ne doit rien en savoir.** Pas encore. Elle n'est pas mauvaise. Mais elle n'est pas libre. » Oratio va se coucher. Du toit de l'autre côté de la rue, il entend des pas légers. Va-et-vient. Va-et-vient."]
    ], "→ „Sie ist nicht schlecht. Aber sie ist nicht frei.“ Was versteckt sich hinter der kleinen Tür? Das erfährst du in A2."),    voc("Haus und Zimmer", [["das Haus / die Wohnung", "maison / appartement"], ["das Zimmer", "pièce"], ["das Wohnzimmer / das Schlafzimmer", "salon / chambre"], ["die Küche / das Bad", "cuisine / salle de bains"], ["der Flur / der Balkon / der Garten", "couloir / balcon / jardin"], ["das Erdgeschoss / der erste Stock", "rez-de-chaussée / premier étage"], ["die Miete", "loyer"]]),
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
      tf("Lena zieht in die Dachwohnung.", true, "Ja."),
      tf("Die Wohnung hat drei Zimmer.", false, "Falsch: nur **ein Zimmer**, eine Küche und ein Bad."),
      tf("Lena sagt, sie war schon einmal in der Wohnung.", false, "Falsch: „**Nein.**“"),
      tf("Berger gibt Oratio einen zweiten Schlüssel.", true, "Ja.")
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
