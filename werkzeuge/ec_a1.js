// Englischkurs A1 – Lektionen 1–3 (Erklärungen je nach gewählter Sprache: DE / FR / EN-Immersion)
(function(){
var D = DE, g = WZ.lang;
function t(en, de, fr){ return g === "en" ? en : g === "fr" ? fr : de; }
function pr(en, de, fr){ var v = t(en, de, fr); return [v, v]; }
var p = function(e, d, f){ return D.p(t(e, d, f), t(e, d, f)); }, h = function(e, d, f){ return D.h(t(e, d, f), t(e, d, f)); },
    tip = function(e, d, f){ return D.tip(t(e, d, f), t(e, d, f)); }, warn = function(e, d, f){ return D.warn(t(e, d, f), t(e, d, f)); };
var gl = function(d, f){ return g === "en" ? "" : g === "fr" ? f : d; };
var ex = function(rows){ return D.ex(rows.map(function(r){ return [r[0], gl(r[1], r[2])]; })); };
var voc = function(title, rows){ return D.voc(t(title[0], title[1], title[2]), rows.map(function(r){ return [r[0], gl(r[1], r[2])]; })); };
var story = function(title, paras, teaser){ if (Array.isArray(title)) title = g === "en" ? title[0] : g === "fr" ? title[2] : title[1]; return D.story(title, paras.map(function(r){ return [r[0], gl(r[1], r[2])]; }), teaser); };
var mc = function(q, o, a, e){ return D.q3(D.mc(pr(q[0], q[1], q[2]), o, a, pr(e[0], e[1], e[2])), q); };
var tf = function(q, ok, e){ var tt = t("true", "richtig", "vrai"), ff = t("false", "falsch", "faux"); return { k: "mc", q: pr(q[0], q[1], q[2]), o: [[tt, tt], [ff, ff]], a: ok ? 0 : 1, e: pr(e[0], e[1], e[2]) }; };
var gap = D.gap, xg = function(title, items){ var v = t(title[0], title[1], title[2]); return D.xg(v, v, items); };
var tb = function(head, rows){ return D.tb(head.map(function(c){ return t(c[0], c[1], c[2]); }), rows.map(function(r){ return r.map(function(c){ return Array.isArray(c) ? t(c[0], c[1], c[2]) : c; }); })); };
var ttl = function(a, b, c){ var v = t(a, b, c); return [v, v]; };
/* Bildsymbole für englische Wörter (Wortlisten sollen Bilder haben) */
(function(){ var M = window.OEMO = window.OEMO || {}; var add = { teacher:"🧑‍🏫", doctor:"🩺", student:"🎓", electrician:"🔌", engineer:"👷", nurse:"🩺", cook:"👩‍🍳", driver:"🚗", edinburgh:"🏰", munich:"🥨", paris:"🗼", water:"💧", coffee:"☕", tea:"🍵", bread:"🍞", apple:"🍎", book:"📖", clock:"🕒", phone:"📱", hello:"👋", goodbye:"👋", sun:"☀️", rain:"🌧️" }; for (var k in add) if (!M[k]) M[k] = add[k]; })();

D.add({ id: "a1-pronunciation", lv: "A1", t: ttl("Alphabet and pronunciation", "Alphabet und Aussprache", "Alphabet et prononciation"),
  s: ttl("The 26 letters, the tricky sounds and the stress – so English sounds like English.", "Die 26 Buchstaben, die schwierigen Laute und die Betonung – so klingt Englisch.", "Les 26 lettres, les sons difficiles et l'accent – pour que l'anglais sonne vraiment anglais."),
  k: "alphabet aussprache pronunciation prononciation th letters buchstaben spelling",
  b: [
    story(["The bookmark", "Das Lesezeichen", "Le marque-page"], [
      ["It is a bright Friday afternoon in August, and after a long journey from Munich, Oratio's last train has just pulled into St Pancras station in London. He steps onto the platform with a suitcase and a piece of paper: 'Charing Cross Road'. He asks a man in a green jacket, 'Excuse me, where is Charing Cross Road?' The man smiles. 'That's a long walk with a suitcase, mate. Take one of the red buses.'", "Es ist ein heller Freitagnachmittag im August, und nach einer langen Reise aus München ist Oratios letzter Zug gerade in den Bahnhof St Pancras in London eingefahren. Er steigt mit einem Koffer und einem Zettel aus: „Charing Cross Road“. Er fragt einen Mann in einer grünen Jacke: „Excuse me, where is Charing Cross Road?“ Der Mann lächelt. „That's a long walk with a suitcase, mate. Take one of the red buses.“", "C'est un vendredi après-midi lumineux d'août, et après un long voyage depuis Munich, le dernier train d'Oratio vient d'entrer en gare de St Pancras, à Londres. Il descend sur le quai avec une valise et un bout de papier : « Charing Cross Road ». Il demande à un homme en veste verte : « Excuse me, where is Charing Cross Road ? » L'homme sourit. « That's a long walk with a suitcase, mate. Take one of the red buses. »"],
      ["Half an hour later he gets off the bus. The street is full of old bookshops, and at number 84 there is a small one with a blue door. Behind the counter stands a young woman with red hair and a pencil behind her ear. 'You must be the new tenant,' she says. 'I'm Isla. And you are …?' – 'Oratio.' – 'How do you spell that?' – 'O-R-A-T-I-O.' She writes it on a bookmark and gives it to him. 'Welcome to London, Oratio. This is your first English lesson: every name needs to be spelled at least once.'", "Eine halbe Stunde später steigt er aus dem Bus. Die Straße ist voller alter Buchhandlungen, und bei Nummer 84 liegt eine kleine mit einer blauen Tür. Hinter dem Tresen steht eine junge Frau mit roten Haaren und einem Bleistift hinter dem Ohr. „You must be the new tenant“, sagt sie. „I'm Isla. And you are …?“ – „Oratio.“ – „How do you spell that?“ – „O-R-A-T-I-O.“ Sie schreibt es auf ein Lesezeichen und gibt es ihm. „Welcome to London, Oratio. Das ist deine erste Englischstunde: Jeder Name muss mindestens einmal buchstabiert werden.“", "Une demi-heure plus tard, il descend du bus. La rue est pleine de vieilles librairies, et au numéro 84 il y en a une petite à la porte bleue. Derrière le comptoir, une jeune femme aux cheveux roux, un crayon derrière l'oreille. « You must be the new tenant », dit-elle. « I'm Isla. And you are … ? » – « Oratio. » – « How do you spell that ? » – « O-R-A-T-I-O. » Elle l'écrit sur un marque-page et le lui donne. « Welcome to London, Oratio. C'est ta première leçon d'anglais : chaque nom doit être épelé au moins une fois. »"]
    ], t("→ A name on a bookmark – and Oratio's first English lesson: every name needs to be spelled at least once.", "→ Ein Name auf einem Lesezeichen – und Oratios erste Englischstunde: Jeder Name muss mindestens einmal buchstabiert werden.", "→ Un nom sur un marque-page – et la première leçon d'anglais d'Oratio : chaque nom doit être épelé au moins une fois.")),
    p("English is not written the way it is spoken. So this chapter gives you the most useful sound rules – and you will hear that the same letters can sound different.", "Englisch wird nicht so gesprochen, wie es geschrieben wird. Dieses Kapitel gibt dir deshalb die nützlichsten Lautregeln – und du wirst hören, dass dieselben Buchstaben unterschiedlich klingen können.", "L'anglais ne se prononce pas comme il s'écrit. Ce chapitre te donne donc les règles de sons les plus utiles – et tu verras que les mêmes lettres peuvent sonner différemment."),
    h("The alphabet", "Das Alphabet", "L'alphabet"),
    tb([["Letters", "Buchstaben", "Lettres"], ["Name of the letter", "Name des Buchstabens", "Nom de la lettre"]], [["A B C D E", "ay · bee · see · dee · ee"], ["F G H I J", "eff · jee · aitch · eye · jay"], ["K L M N O", "kay · ell · em · en · oh"], ["P Q R S T", "pee · cue · ar · ess · tee"], ["U V W X Y Z", "you · vee · double-you · ex · why · zed (UK) / zee (US)"]]),
    ex([["How do you spell your name?", "Wie buchstabiert man deinen Namen?", "Comment épelle-t-on ton nom ?"], ["My name is Isla: I-S-L-A.", "Mein Name ist Isla: I-S-L-A.", "Je m'appelle Isla : I-S-L-A."]]),
    h("The sound “th”", "Der Laut „th“", "Le son « th »"),
    p("Put the tip of your tongue **between your teeth** and blow: **think**, **three**, **thank you**. For the voiced version (**this**, **that**, **the**) use your voice at the same time.", "Lege die Zungenspitze **zwischen die Zähne** und puste: **think**, **three**, **thank you**. Beim stimmhaften Laut (**this**, **that**, **the**) sprichst du gleichzeitig mit Stimme. Deutsche sagen oft „s“ oder „z“ – das ist der typische Fehler.", "Place le bout de la langue **entre les dents** et souffle : **think**, **three**, **thank you**. Pour le son voisé (**this**, **that**, **the**), fais vibrer la voix en même temps. Les francophones disent souvent « s » ou « z » – c'est l'erreur typique."),
    tb([["Spelling", "Schreibung", "Écriture"], ["Sound", "Laut", "Son"], ["Examples", "Beispiele", "Exemples"]], [
      ["th", ["voiceless: tongue between the teeth", "stimmlos: Zunge zwischen den Zähnen", "sourd : langue entre les dents"], "think, thank, three, month"],
      ["th", ["voiced: tongue between the teeth + voice", "stimmhaft: Zunge zwischen den Zähnen + Stimme", "voisé : langue entre les dents + voix"], "this, that, mother, the"],
      ["w", ["rounded lips, like “oo” + vowel", "runde Lippen, wie „u“ + Vokal (kein deutsches w)", "lèvres arrondies, comme « ou » + voyelle"], "water, wine, week"],
      ["r", ["tongue tip back, never rolled", "Zungenspitze zurück, nicht rollen", "pointe de la langue en arrière, jamais roulé"], "red, right, car"],
      ["h", ["always breathed, never silent", "immer gehaucht, nie stumm", "toujours soufflé, jamais muet"], "hello, house, who"]]),
    warn("A few sounds cause mistakes for almost everybody: **w** is not a v (water ≠ vater), **r** is not rolled, and **h** is always pronounced (hello, not 'ello).", "Einige Laute machen fast allen Probleme: **w** ist kein v (water ≠ „wahter“ mit deutschem w), **r** wird nicht gerollt und **h** wird immer gesprochen (hello, nicht „ello“). Auch das **v** ist weich: very, nicht „fery“.", "Quelques sons posent problème à presque tout le monde : **w** n'est pas un v (water ≠ « vater »), le **r** ne se roule pas et le **h** se prononce toujours (hello, pas « ello »)."),
    h("Stress", "Betonung", "L'accent tonique"),
    p("In English one syllable in every word is stressed strongly: **TEAcher**, **ho-TEL**, **ENgineer** – wrong stress makes words hard to understand.", "Im Englischen wird in jedem Wort eine Silbe stark betont: **TEAcher**, **ho-TEL**, **engi-NEER** – falsche Betonung macht Wörter schwer verständlich. Anders als im Deutschen liegt der Druck nicht immer auf der ersten Silbe.", "En anglais, une syllabe de chaque mot est fortement accentuée : **TEAcher**, **ho-TEL**, **engi-NEER** – un mauvais accent rend le mot difficile à comprendre. Contrairement au français, l'accent n'est pas toujours sur la dernière syllabe."),
    voc(["Sounds you can hear", "Laute zum Üben", "Sons à pratiquer"], [["think / thank you", "denken / danke", "penser / merci"], ["three", "drei", "trois"], ["water", "Wasser", "eau"], ["hello", "hallo", "bonjour"], ["house", "Haus", "maison"], ["the weather", "das Wetter", "la météo"]]),
    D.tief(ttl("Why English spelling is so strange", "Warum die englische Schreibung so seltsam ist", "Pourquoi l'orthographe anglaise est si étrange"), [
      [t("English has borrowed words from French, Latin, German and Norse – and the spelling stayed while the pronunciation changed. That is why 'through', 'though' and 'tough' look alike but sound different.", "Englisch hat Wörter aus dem Französischen, Lateinischen, Deutschen und Nordischen übernommen – die Schreibung blieb, die Aussprache änderte sich. Darum sehen „through“, „though“ und „tough“ ähnlich aus, klingen aber verschieden.", "L'anglais a emprunté des mots au français, au latin, à l'allemand et au norrois – l'orthographe est restée, la prononciation a changé. C'est pourquoi « through », « though » et « tough » se ressemblent mais sonnent différemment.")].concat([])
    ].map(function(r){ var v = r[0]; return [v, v]; }))
  ],
  x: [
    xg(["About the story", "Zur Geschichte", "Sur l'histoire"], [
      tf(["Oratio is in London.", "Oratio ist in London.", "Oratio est à Londres."], true, ["Yes: on Charing Cross Road.", "Ja: in der Charing Cross Road.", "Oui : dans Charing Cross Road."]),
      tf(["The woman's name is Anna.", "Die Frau heißt Anna.", "La femme s'appelle Anna."], false, ["No: she is called Isla.", "Nein: Sie heißt Isla.", "Non : elle s'appelle Isla."])
    ]),
    xg(["Sounds", "Laute", "Sons"], [
      mc(["Which word starts with the “th” sound?", "Welches Wort beginnt mit dem „th“-Laut?", "Quel mot commence par le son « th » ?"], ["see", "think", "sing", "zoo"], 1, ["think = /θɪŋk/.", "think = /θɪŋk/.", "think = /θɪŋk/."]),
      mc(["How is “water” pronounced at the start?", "Wie klingt „water“ am Anfang?", "Comment se prononce le début de « water » ?"], ["like v", "like w (rounded lips)", "like b", "like f"], 1, ["English w = rounded lips, not a v.", "Englisches w = runde Lippen, kein v.", "Le w anglais = lèvres arrondies, pas un v."]),
      mc(["Where is the stress in “hotel”?", "Wo liegt die Betonung in „hotel“?", "Où est l'accent dans « hotel » ?"], ["ho-", "-tel", "both equal", "neither"], 1, ["ho-TEL.", "ho-TEL.", "ho-TEL."])
    ])
  ]
});

D.add({ id: "a1-introductions", lv: "A1", t: ttl("Introducing yourself", "Sich vorstellen", "Se présenter"),
  s: ttl("To be, I / you / he / she, name, age, job and where you are from.", "To be, ich / du / er / sie, Name, Alter, Beruf und Herkunft.", "To be, je / tu / il / elle, nom, âge, métier et origine."),
  k: "vorstellen se présenter introductions to be i am name age job",
  b: [
    p("**Hello! I'm Oratio.** With the verb **to be** you can say who you are, how old you are and what you do.", "**Hello! I'm Oratio.** Mit dem Verb **to be** sagst du, wer du bist, wie alt du bist und was du beruflich machst.", "**Hello! I'm Oratio.** Avec le verbe **to be** tu dis qui tu es, quel âge tu as et ce que tu fais comme métier."),
    h("The verb “to be”", "Das Verb „to be“", "Le verbe « to be »"),
    tb([["Person", "Person", "Personne"], ["Full form", "Vollform", "Forme complète"], ["Short form", "Kurzform", "Forme courte"]], [["I", "I am", "I'm"], ["you", "you are", "you're"], ["he / she / it", "he is · she is · it is", "he's · she's · it's"], ["we", "we are", "we're"], ["you (plural)", "you are", "you're"], ["they", "they are", "they're"]]),
    p("English always needs the subject: **I am** a teacher, never just 'am a teacher'. There is only one word for “you” – no du/Sie, no tu/vous.", "Englisch braucht immer das Subjekt: **I am** a teacher, nie nur „am a teacher“. Es gibt nur ein Wort für „du/Sie“: **you** – kein Unterschied zwischen vertraut und höflich.", "L'anglais exige toujours le sujet : **I am** a teacher, jamais « am a teacher ». Il n'y a qu'un seul mot pour « tu/vous » : **you** – pas de différence entre familier et poli."),
    h("Name, age, job, origin", "Name, Alter, Beruf, Herkunft", "Nom, âge, métier, origine"),
    ex([["My name is Oratio. / I'm Oratio.", "Ich heiße Oratio.", "Je m'appelle Oratio."], ["I am 34 years old.", "Ich bin 34 Jahre alt.", "J'ai 34 ans."], ["I'm an electronics technician.", "Ich bin Elektroniker.", "Je suis électronicien."], ["I'm from Germany. / I live in Munich.", "Ich komme aus Deutschland. / Ich wohne in München.", "Je viens d'Allemagne. / J'habite à Munich."], ["Nice to meet you!", "Freut mich!", "Enchanté !"]]),
    warn("**Age uses to be:** 'I am 34' – never 'I have 34 years'. And **professions take a/an:** 'I am a teacher' (unlike German 'Ich bin Lehrer').", "**Das Alter mit to be:** „I am 34“ – nicht „I have 34“. Und **Berufe brauchen a/an:** „I am a teacher“ (anders als deutsch „Ich bin Lehrer“).", "**L'âge avec to be :** « I am 34 » – jamais « I have 34 years » (comme en français avec avoir). Et **les métiers prennent a/an :** « I am a teacher » (contrairement au français « Je suis professeur »)."),
    h("Questions and negatives", "Fragen und Verneinung", "Questions et négation"),
    tb([["Statement", "Aussage", "Phrase"], ["Question", "Frage", "Question"], ["Negative", "Verneinung", "Négation"]], [["You are a student.", "Are you a student?", "You are not (aren't) a student."], ["She is from Paris.", "Is she from Paris?", "She is not (isn't) from Paris."], ["I am tired.", "Am I late?", "I am not (I'm not) tired."]]),
    p("For questions turn the verb and the subject round: **Are you …? Is she …?** Negatives take **not** after the verb.", "Bei Fragen vertauschst du Verb und Subjekt: **Are you …? Is she …?** Die Verneinung steht mit **not** nach dem Verb.", "Pour les questions, on inverse le verbe et le sujet : **Are you …? Is she …?** La négation se fait avec **not** après le verbe."),
    voc(["Jobs and places", "Berufe und Orte", "Métiers et lieux"], [["a teacher", "Lehrer(in)", "professeur"], ["a doctor", "Arzt / Ärztin", "médecin"], ["a student", "Student(in)", "étudiant(e)"], ["an electrician", "Elektriker(in)", "électricien(ne)"], ["an engineer", "Ingenieur(in)", "ingénieur(e)"], ["a nurse", "Krankenpfleger(in)", "infirmier / infirmière"], ["London", "London", "Londres"], ["Munich", "München", "Munich"], ["Paris", "Paris", "Paris"]]),
    D.fehler(ttl("Typical mistakes", "Typische Fehler", "Erreurs typiques"), g === "en" ? [] : g === "fr"
      ? [["I have 34 years.", "I am 34 (years old).", "L'âge se dit avec to be, pas avec avoir."], ["I am teacher.", "I am a teacher.", "Les métiers prennent a/an en anglais."], ["I am from the Germany.", "I am from Germany.", "Pas d'article devant les noms de pays."]]
      : [["I have 34 years.", "I am 34 (years old).", "Das Alter steht mit to be, nicht mit have."], ["I am teacher.", "I am a teacher.", "Berufe brauchen im Englischen a/an."], ["I am come from Germany.", "I come from Germany. / I am from Germany.", "Nach to be kein zweites Verb: entweder come oder am from."]])
  ],
  x: [
    xg(["Practice", "Übungen", "Exercices"], [
      gap("I ___ from Munich.", "am", pr("I am from Munich.", "I am from Munich.", "I am from Munich.")),
      gap("She ___ a doctor.", "is", pr("She is a doctor.", "She is a doctor.", "She is a doctor.")),
      gap("___ you a student?", "Are", pr("Are you a student?", "Are you a student?", "Are you a student?")),
      mc(["Which sentence is correct?", "Welcher Satz ist richtig?", "Quelle phrase est correcte ?"], ["I have 34 years.", "I am 34 years old.", "I 34 years.", "I am 34 year."], 1, ["Age: to be + number (+ years old).", "Alter: to be + Zahl (+ years old).", "Âge : to be + nombre (+ years old)."]),
      mc(["Which sentence is correct?", "Welcher Satz ist richtig?", "Quelle phrase est correcte ?"], ["He is teacher.", "He is a teacher.", "He a teacher is.", "He are a teacher."], 1, ["Professions take a / an.", "Berufe brauchen a / an.", "Les métiers prennent a / an."]),
      tf(["“You're” means “you are”.", "„You're“ bedeutet „you are“.", "« You're » signifie « you are »."], true, ["Yes: it is the short form.", "Ja: Es ist die Kurzform.", "Oui : c'est la forme courte."])
    ])
  ]
});

D.add({ id: "a1-numbers", lv: "A1", t: ttl("Numbers and time", "Zahlen und Uhrzeit", "Nombres et heure"),
  s: ttl("0–100, telling the time, days of the week and the date.", "0–100, Uhrzeit, Wochentage und Datum.", "0–100, l'heure, les jours de la semaine et la date."),
  k: "zahlen numbers uhrzeit time nombres heure wochentage days",
  b: [
    p("Isla gives Oratio a bus ticket: 'The bus leaves at **half past nine** from stop **fourteen**.' Numbers and time matter every day in London.", "Isla gibt Oratio ein Busticket: „The bus leaves at **half past nine** from stop **fourteen**.“ Zahlen und Uhrzeit sind in London jeden Tag wichtig.", "Isla donne un ticket de bus à Oratio : « The bus leaves at **half past nine** from stop **fourteen**. » Les nombres et l'heure comptent tous les jours à Londres."),
    h("Numbers", "Zahlen", "Les nombres"),
    tb([["0–10","0–10","0–10"], ["11–19","11–19","11–19"], ["20–100","20–100","20–100"]], [["0 zero · 1 one · 2 two · 3 three · 4 four · 5 five · 6 six · 7 seven · 8 eight · 9 nine · 10 ten", "11 eleven · 12 twelve · 13 thirteen · 14 fourteen · 15 fifteen · 16 sixteen · 17 seventeen · 18 eighteen · 19 nineteen", "20 twenty · 21 twenty-one · 30 thirty · 40 forty · 50 fifty · 60 sixty · 70 seventy · 80 eighty · 90 ninety · 100 a hundred"]]),
    p("Teens end in **-teen** (stress on the end: thir-TEEN), tens end in **-ty** (stress at the start: THIR-ty). Compound numbers are written with a hyphen: **twenty-one**.", "Die Zahlen 13–19 enden auf **-teen** (Betonung hinten: thir-TEEN), die Zehner auf **-ty** (Betonung vorn: THIR-ty). Zusammengesetzte Zahlen schreibt man mit Bindestrich: **twenty-one** – und anders als im Deutschen kommt der Zehner zuerst (nicht „ein-und-zwanzig“).", "Les nombres 13–19 finissent par **-teen** (accent à la fin : thir-TEEN), les dizaines par **-ty** (accent au début : THIR-ty). Les nombres composés s'écrivent avec un trait d'union : **twenty-one**. Et il n'y a pas de « soixante-dix » ou « quatre-vingts » : seventy, eighty, ninety."),
    h("Telling the time", "Die Uhrzeit", "L'heure"),
    tb([["Time", "Uhrzeit", "Heure"], ["Say it like this", "So sagt man es", "Comment le dire"]], [["9:00", "It's nine o'clock."], ["9:15", "It's a quarter past nine."], ["9:30", "It's half past nine."], ["9:45", "It's a quarter to ten."], ["9:10", "It's ten past nine."], ["9:50", "It's ten to ten."]]),
    warn("**Half past nine = 9:30.** Count from the hour before. Use **past** after the hour and **to** before the next hour. Careful: UK “half ten” (informal) means 10:30!", "**Half past nine = 9:30.** Achtung: Deutsch „halb zehn“ = 9:30, aber das umgangssprachliche britische „half ten“ bedeutet **10:30**. Sag lieber **half past nine**. Nach der vollen Stunde nimmst du **past**, vor der nächsten **to**.", "**Half past nine = 9 h 30.** On compte à partir de l'heure précédente. Après l'heure on dit **past**, avant l'heure suivante **to** : a quarter to ten = 9 h 45. Attention : « half ten » (familier, UK) signifie 10 h 30 !"),
    h("Days and months", "Wochentage und Monate", "Jours et mois"),
    tb([["Days", "Wochentage", "Jours"], ["Months", "Monate", "Mois"]], [["Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday", "January · February · March · April · May · June · July · August · September · October · November · December"]]),
    p("Days and months always start with a **capital letter**: on **Monday**, in **September**. Use **on** with days, **in** with months and **at** with clock times.", "Wochentage und Monate schreibt man immer **groß**: on **Monday**, in **September**. Mit Wochentagen steht **on**, mit Monaten **in**, mit Uhrzeiten **at**.", "Les jours et les mois prennent toujours une **majuscule** : on **Monday**, in **September**. On emploie **on** avec les jours, **in** avec les mois et **at** avec l'heure."),
    voc(["Useful words", "Nützliche Wörter", "Mots utiles"], [["today", "heute", "aujourd'hui"], ["tomorrow", "morgen", "demain"], ["yesterday", "gestern", "hier"], ["a clock", "eine Uhr", "une horloge"], ["a phone number", "eine Telefonnummer", "un numéro de téléphone"], ["early / late", "früh / spät", "tôt / tard"]])
  ],
  x: [
    xg(["Practice", "Übungen", "Exercices"], [
      mc(["What is 15 in English?", "Wie heißt 15 auf Englisch?", "Comment dit-on 15 en anglais ?"], ["fifty", "fifteen", "fiveteen", "fiftin"], 1, ["15 = fifteen; 50 = fifty.", "15 = fifteen; 50 = fifty.", "15 = fifteen ; 50 = fifty."]),
      mc(["9:30 is …", "9:30 ist …", "9 h 30, c'est …"], ["a quarter past nine", "half past nine", "half to ten", "nine thirty o'clock"], 1, ["half past nine.", "half past nine.", "half past nine."]),
      mc(["9:45 is …", "9:45 ist …", "9 h 45, c'est …"], ["a quarter past nine", "a quarter to ten", "ten past nine", "half past nine"], 1, ["a quarter to ten.", "a quarter to ten.", "a quarter to ten."]),
      gap("The bus leaves ___ Monday.", "on", pr("on Monday.", "on Monday.", "on Monday.")),
      gap("We meet ___ September.", "in", pr("in September.", "in September.", "in September.")),
      gap("The film starts ___ eight o'clock.", "at", pr("at eight o'clock.", "at eight o'clock.", "at eight o'clock."))
    ])
  ]
});
})();
