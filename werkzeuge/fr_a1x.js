(function(){var E=window.EN;if(!E)return;E.addFr({"g6cmy6":"Pluriel de « un journal » ?","1909na8":"Ouvre (sans -s).","115qfi0":"Que veut dire *Ne quittez pas !* au téléphone ?","h7uljw":"Restez en ligne !","citgc9":"Raccrochez !","kcb6wr":"Parlez plus fort !","w3m0vb":"Rappelez plus tard !","13381gh":"ne pas quitter = rester en ligne."});E.add({"g6cmy6":"Plural of 'un journal'?","1909na8":"Ouvre (no -s).","115qfi0":"What does *Ne quittez pas !* mean on the phone?","h7uljw":"Hold the line!","citgc9":"Hang up!","kcb6wr":"Speak up!","w3m0vb":"Call back later!","13381gh":"ne pas quitter = to stay on the line."});})();
// Französischkurs A1 – Vertiefung: Lernziele, Redemittel, typische Fehler, Hören, Diktat, Sortieren
(function(){
var D = FZ, mc = D.mc, gap = D.gap, gn = D.gn, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, voc = D.voc;
function F(t1,t2,rows){ return D.fehler([t1,t2], rows); }

D.extend("a1-aussprache", {
  b: [
    D.lz([["das Alphabet und die Akzente sicher lesen","lire l'alphabet et les accents avec assurance"],["Nasale (on, an, in) und das französische r aussprechen","prononcer les nasales et le r français"],["stumme Endbuchstaben erkennen","reconnaître les lettres finales muettes"],["deinen Namen auf Französisch buchstabieren","épeler ton nom en français"]]),
    F("Typische Fehler: Aussprache","Erreurs fréquentes : prononciation",[
      ["Paris = „Pa-ris“ mit hartem s","Paris = „Pa-ri“","Das End-s ist stumm: Paris, vous, trois, petits."],
      ["Bonjour = „bon-schur“ mit deutschem sch-r","Bonjour = „bõ-schur“","Nasal: o + n klingt durch die Nase, das n wird nicht gesprochen."],
      ["je = „jeh“ wie y","je = „sche“ (stimmhaft)","j und g vor e/i sind stimmhaft wie in „Genie“."],
      ["rue = „ru-e“ mit zwei Silben","rue = „rü“","u wird wie deutsches ü gesprochen."],
      ["hôtel = „hotel“ mit h","hôtel = „otel“","Das h ist immer stumm."]
    ]),
    D.box("Redemittel: Wenn du etwas nicht verstehst",["**Pardon ?** – Wie bitte?","**Pouvez-vous répéter, s'il vous plaît ?** – Können Sie das wiederholen?","**Plus lentement, s'il vous plaît.** – Langsamer, bitte.","**Comment ça s'écrit ?** – Wie schreibt man das?","**Vous pouvez l'épeler ?** – Können Sie das buchstabieren?"])
  ],
  x: [
    xg("Hören und schreiben","Écouter et écrire",[
      D.diktat("Je m'appelle Anna et j'habite à Paris.","Großschreibung: Anna, Paris."),
      D.diktat("Il est très content.","très mit Akzent grave."),
      D.hoer("Mon nom est Martin. M-A-R-T-I-N.","Wie schreibt man den Namen?",["Martin","Marten","Martain"],0,"M-A-R-T-I-N."),
      D.sort(["Nasal","kein Nasal"],[["bon",0],["vin",0],["blanc",0],["bonne",1],["une",1],["Anne",1]],"Vor n + Vokal (bonne) oder doppeltem n ist der Vokal nicht nasal."),
      mc("Wie klingt „u“ in „rue“?",["wie deutsches ü","wie deutsches u","wie o","wie i"],0,"ü."),
      mc("Welcher Buchstabe ist in „hôtel“ stumm?",["h","t","l","e"],0,"Das h.")
    ])
  ]
});

D.extend("a1-vorstellen", {
  b: [
    D.lz([["dich und andere vorstellen","te présenter et présenter les autres"],["nach Name, Herkunft, Wohnort, Beruf und Alter fragen","demander nom, origine, domicile, profession et âge"],["zwischen tu und vous wählen","choisir entre tu et vous"],["eine kurze Selbstvorstellung sprechen","faire une courte présentation"]]),
    D.box("Redemittel: Kennenlernen",["**Enchanté(e) !** – Freut mich!","**Vous venez d'où ?** – **Je viens d'Allemagne.** – Woher kommen Sie?","**Qu'est-ce que vous faites dans la vie ?** – **Je suis infirmier.** – Was machen Sie beruflich?","**Ça fait longtemps que vous habitez ici ?** – Wohnen Sie schon lange hier?","**Et vous ?** – Und Sie?"]),
    F("Typische Fehler: Vorstellen","Erreurs fréquentes : se présenter",[
      ["J'**ai** 34 ans **vieux**.","J'**ai** 34 **ans**.","Alter mit avoir: j'ai 34 ans (nicht être)."],
      ["Je suis **un** infirmier.","Je suis infirmier.","Berufe ohne Artikel: je suis professeur, elle est médecin."],
      ["Je **suis appelle** Anna.","Je **m'appelle** Anna.","Name: je m'appelle (wörtlich: ich nenne mich); „je suis appelle“ gibt es nicht."],
      ["Je viens **de** Allemagne.","Je viens **d'**Allemagne.","de vor Vokal: d'Allemagne, d'Italie."]
    ]),
    voc("Mehr zum Vorstellen",[["le nom de famille / le prénom","der Familienname / der Vorname"],["la nationalité","die Staatsangehörigkeit"],["marié(e) / célibataire","verheiratet / ledig"],["la langue maternelle","die Muttersprache"],["le métier / la profession","der Beruf"],["faire connaissance","kennenlernen"],["le pays d'origine","das Herkunftsland"],["les loisirs (m.)","die Hobbys"]])
  ],
  x: [
    xg("Hören und sprechen","Écouter et parler",[
      D.hoer("Je m'appelle Julie, j'ai vingt-quatre ans et je viens de Belgique.","Woher kommt Julie?",["aus Belgien","aus der Schweiz","aus Spanien"],0,"Belgique."),
      D.hoer("Bonjour, je suis Monsieur Dubois. Je suis professeur et j'habite à Lyon.","Was ist Herr Dubois von Beruf?",["Lehrer","Arzt","Student"],0,"Professeur."),
      D.diktat("Enchanté de faire votre connaissance.","faire votre connaissance."),
      D.sort(["Frage","Antwort"],[["Tu viens d'où ?",0],["Quel âge as-tu ?",0],["Tu fais quoi ?",0],["De Paris.",1],["J'ai 34 ans.",1],["Je suis étudiant.",1]],"Fragen oder Antworten."),
      mc("Wen siezt man?",["einen unbekannten Chef","einen Freund","ein Kind","seinen Bruder"],0,"vous."),
      gn("Je ___ Marie. (m'appeler)","m'appelle","je m'appelle.")
    ])
  ]
});

D.extend("a1-zahlen", {
  b: [
    D.lz([["Zahlen bis 100 und darüber lesen und sagen","lire et dire les nombres jusqu'à 100 et plus"],["die 70er, 80er, 90er sicher bilden","former les nombres 70, 80, 90 avec assurance"],["die Uhrzeit sagen","dire l'heure"],["Datum und Telefonnummern nennen","dire la date et les numéros de téléphone"]]),
    F("Typische Fehler: Zahlen und Zeit","Erreurs fréquentes : nombres et heure",[
      ["70 = soixante et dix","70 = soixante-dix","In Frankreich: soixante-dix (60+10); in Belgien und der Schweiz sagt man septante."],
      ["80 = huit-dix","80 = quatre-vingts","quatre-vingts = 4 × 20 (in Teilen der Schweiz huitante)."],
      ["Il est **trois heures et demi**.","Il est trois heures **et demie**.","demi(e) stimmt mit heure (f.) überein: et demie; aber midi et demi."],
      ["Il est quinze heures **et quart**.","Il est trois heures **et quart** / quinze heures quinze.","Umgangssprachlich: 12-Stunden-Uhr mit „et quart“; offiziell: 15 h 15."],
      ["**Le** lundi (einmal)","**Lundi** / **le lundi** (immer montags)","lundi = dieser Montag; le lundi = jeden Montag."]
    ]),
    D.box("Redemittel: Uhrzeit und Termin",["**Quelle heure est-il ?** – Wie spät ist es?","**À quelle heure ?** – Um wie viel Uhr?","**À huit heures et demie.** – Um halb neun.","**De neuf heures à cinq heures.** – Von neun bis fünf.","**On est le combien ?** – Der Wievielte ist heute?"])
  ],
  x: [
    xg("Hören: Zahlen und Zeit","Écouter : nombres et heure",[
      D.hoer("Il est trois heures et quart.","Wie spät ist es?",["3.15 Uhr","3.45 Uhr","2.15 Uhr"],0,"trois heures et quart = 3.15."),
      D.hoer("Le cours commence à huit heures et demie.","Wann beginnt der Kurs?",["8.30 Uhr","9.30 Uhr","8.15 Uhr"],0,"huit heures et demie = 8.30."),
      D.hoer("Mon numéro est zéro six, douze, quarante-cinq, soixante-dix-huit, quatre-vingt-neuf.","Wie endet die Nummer?",["78 89","68 79","70 98"],0,"soixante-dix-huit, quatre-vingt-neuf."),
      D.diktat("Mon anniversaire est le six novembre.","le six novembre."),
      D.sort(["offiziell","umgangssprachlich"],[["quinze heures trente",0],["dix-huit heures",0],["treize heures quinze",0],["trois heures et demie",1],["six heures et quart",1],["midi moins cinq",1]],"24-Stunden = offiziell."),
      gn("quatre-vingt-dix = ___ (Ziffern)","90","4 × 20 + 10 = 90.")
    ])
  ]
});

D.extend("a1-artikel", {
  b: [
    D.lz([["das Genus (le / la) mit Hilfen erraten","deviner le genre grâce à des indices"],["den Plural bilden","former le pluriel"],["bestimmten und unbestimmten Artikel richtig verwenden","employer correctement l'article défini et indéfini"],["Nomen immer mit Artikel lernen","toujours apprendre les noms avec l'article"]]),
    F("Typische Fehler: Artikel und Plural","Erreurs fréquentes : article et pluriel",[
      ["**la** problème, **le** maison","**le** problème, **la** maison","Genus von Deutsch nicht übertragbar: der Tisch = la table (f.)!"],
      ["les **chevals**","les **chevaux**","Plural -al → -aux: cheval – chevaux, journal – journaux."],
      ["**le** eau, **le** hôtel","**l'**eau, **l'**hôtel","Vor Vokal / stummem h: l'."],
      ["J'ai **un** amie.","J'ai **une** amie.","Der Artikel richtet sich nach dem Geschlecht der Person."],
      ["des **livre** (hört man nicht)","des **livres**","Das Plural-s ist stumm, aber man schreibt es – hörbar ist nur der Artikel (les/des)."]
    ]),
    voc("Mehr Nomen für den Alltag",[["la clé","der Schlüssel"],["le portable","das Handy"],["le sac","die Tasche"],["la carte d'identité","der Ausweis"],["l'argent (m.)","das Geld"],["l'ami / l'amie","der Freund / die Freundin"],["la montre","die Uhr (Armband)"],["la fenêtre","das Fenster"]])
  ],
  x: [
    xg("Artikel hören und sortieren","Entendre et trier les articles",[
      D.sort(["le","la"],[["le livre",0],["le café",0],["le soleil",0],["la table",1],["la fenêtre",1],["la maison",1]],"Genus mitlernen."),
      D.hoer("Les enfants jouent dans le jardin.","Welcher Artikel steht bei „enfants“?",["les","le","la"],0,"les enfants – Plural."),
      D.diktat("La chatte dort sur le canapé.","la chatte, le canapé."),
      mc("Welche Endung ist fast immer feminin?",["-tion","-age","-ment","-eau"],0,"-tion → la."),
      mc("Plural von „un journal“?",["des journaux","des journals","des journales","des journaus"],0,"-al → -aux: journaux."),
      gn("___ eau est froide. (Artikel + Vokal)","L'","l'eau.")
    ])
  ]
});

D.extend("a1-praesens", {
  b: [
    D.lz([["Verben auf -er konjugieren","conjuguer les verbes en -er"],["être, avoir, aller, faire sicher verwenden","employer être, avoir, aller, faire avec assurance"],["die stummen Endungen von den hörbaren unterscheiden","distinguer terminaisons muettes et audibles"],["über Alltag und Hobbys sprechen","parler du quotidien et des loisirs"]]),
    F("Typische Fehler: Présent","Erreurs fréquentes : présent",[
      ["Je **suis** faim.","J'**ai** faim.","avoir: faim, soif, peur, chaud, froid – nicht être."],
      ["Nous **allez** au cinéma.","Nous **allons** au cinéma.","aller: je vais, tu vas, il va, nous allons, vous allez, ils vont."],
      ["Vous **faisez** du sport.","Vous **faites** du sport.","faire: vous faites (Ausnahme)."],
      ["Je **mangeons** une pomme.","Je **mange** une pomme.","je → -e; nous → -ons: nous mangeons (mit e wegen g)."],
      ["Ils parlent = „par-lent“ (mit t)","Ils parlent = „parl“","-ent ist stumm: il parle = ils parlent (gleich gesprochen)."]
    ]),
    D.box("Redemittel: Über den Tag und Hobbys sprechen",["**Qu'est-ce que tu fais le week-end ?** – Was machst du am Wochenende?","**J'aime jouer au foot.** – Ich spiele gern Fußball.","**Je lis souvent / parfois. Je ne lis jamais.** – Ich lese oft / manchmal / nie.","**Ça me plaît.** – Das gefällt mir.","**Tu as un passe-temps ?** – Hast du ein Hobby?"])
  ],
  x: [
    xg("Verben hören und anwenden","Entendre et utiliser les verbes",[
      D.hoer("Elle va au travail à vélo tous les jours.","Wie kommt sie zur Arbeit?",["mit dem Fahrrad","mit dem Bus","zu Fuß"],0,"à vélo."),
      D.diktat("Il lit un livre chaque soir.","il lit."),
      D.sort(["regelmäßig (-er)","unregelmäßig"],[["parler",0],["habiter",0],["manger",0],["être",1],["aller",1],["faire",1]],"-er-Verben sind regelmäßig (außer aller)."),
      gn("Nous ___ à Paris. (habiter)","habitons","nous habitons."),
      gn("Vous ___ du sport. (faire)","faites","vous faites."),
      mc("Welche Form ist richtig?",["Ils vont au marché.","Ils allent au marché.","Ils aller au marché.","Ils vais au marché."],0,"ils vont.")
    ])
  ]
});

D.extend("a1-satz", {
  b: [
    D.lz([["Aussagesätze bilden (Subjekt – Verb – Objekt)","former des phrases (sujet – verbe – objet)"],["Ja/Nein-Fragen mit est-ce que und Intonation stellen","poser des questions avec est-ce que et l'intonation"],["mit ne … pas verneinen","nier avec ne … pas"],["Sätze mit et, mais, ou, parce que verbinden","relier des phrases avec et, mais, ou, parce que"]]),
    F("Typische Fehler: Satzbau","Erreurs fréquentes : construction",[
      ["Je **pas** parle français.","Je **ne** parle **pas** français.","ne steht vor, pas nach dem Verb."],
      ["Je n'ai **pas de** un frère.","Je n'ai **pas de** frère.","Nach der Verneinung: un/une/des → de (d')."],
      ["Où **habites tu** ?","Où **habites-tu** ? / Où est-ce que tu habites ?","Bei der Inversion steht ein Bindestrich zwischen Verb und Pronomen; im Alltag genügen est-ce que oder die Intonation."],
      ["Je pas **sais**.","Je **ne sais pas**.","Beide Teile der Verneinung."],
      ["Je mange **parce** j'ai faim.","Je mange **parce que** j'ai faim.","parce que besteht aus zwei Wörtern (mündlich üblich; „car“ eher geschrieben)."]
    ]),
    voc("Mehr Wörter zum Satzbau",[["la phrase / le mot","der Satz / das Wort"],["le verbe / le sujet","das Verb / das Subjekt"],["la question / la réponse","die Frage / die Antwort"],["la négation","die Verneinung"],["le point / la virgule","der Punkt / das Komma"],["le point d'interrogation","das Fragezeichen"],["affirmatif / négatif","bejahend / verneinend"],["poser une question","eine Frage stellen"]])
  ],
  x: [
    xg("Satzbau trainieren","S'entraîner à la construction",[
      D.sort(["Aussage","Frage"],[["Je travaille à Lyon.",0],["Elle vient d'Italie.",0],["Il pleut.",0],["Tu travailles à Lyon ?",1],["D'où vient-elle ?",1],["Est-ce qu'il pleut ?",1]],"Aussage oder Frage."),
      ord(["Je","ne","parle","pas","allemand","."],"Je ne parle pas allemand .","ne … pas um das Verb."),
      ord(["Où","est-ce","que","tu","habites","?"],"Où est-ce que tu habites ?","est-ce que."),
      ord(["Je","n'ai","pas","de","voiture","."],"Je n'ai pas de voiture .","pas de."),
      D.diktat("Je suis fatigué, mais je travaille encore.","mais."),
      D.hoer("Tu habites à Paris ou à Lyon ?","Welche Frage ist das?",["Frage ohne Fragewort","W-Frage","Aussage"],0,"Kein Fragewort (où, quand …), nur Intonation; ou = oder.")
    ])
  ]
});

D.extend("a1-possessiv", {
  b: [
    D.lz([["Familienmitglieder benennen","nommer les membres de la famille"],["mon, ton, son … richtig verwenden","employer correctement mon, ton, son …"],["über Familie und Freunde sprechen","parler de la famille et des amis"],["einen Stammbaum beschreiben","décrire un arbre généalogique"]]),
    F("Typische Fehler: Possessivbegleiter","Erreurs fréquentes : possessifs",[
      ["Anna parle de **son** mère.","Anna parle de **sa** mère.","Der Begleiter richtet sich nach dem Besitztum (mère = f.), nicht nach dem Besitzer: sa mère (von ihm oder ihr)."],
      ["**ma** amie","**mon** amie","Vor Vokal: mon, ton, son – auch bei feminin."],
      ["**leurs** père (ein Vater)","**leur** père","leur (Singular) / leurs (Plural)."],
      ["**mes** frère","**mon** frère","Singular: mon; Plural: mes."]
    ]),
    D.box("Redemittel: Über die Familie sprechen",["**J'ai deux frères et une sœur.** – Ich habe zwei Brüder und eine Schwester.","**Ma sœur est plus âgée que moi.** – Meine Schwester ist älter als ich.","**Ce sont mes amis.** – Das sind meine Freunde.","**Comment s'appelle ton frère ?** – Wie heißt dein Bruder?","**Tu as des enfants ?** – Hast du Kinder?"])
  ],
  x: [
    xg("Familie hören und sortieren","Écouter et trier la famille",[
      D.hoer("Voici ma sœur Lisa. Elle a vingt ans et elle étudie à Lyon.","Was macht Lisa?",["Sie studiert.","Sie arbeitet.","Sie kocht."],0,"Elle étudie."),
      D.sort(["männlich","weiblich"],[["le père",0],["le frère",0],["l'oncle",0],["la mère",1],["la sœur",1],["la tante",1]],"Genus."),
      D.diktat("Mes parents habitent dans une petite maison.","mes (Plural), petite."),
      gn("C'est ___ frère. (mein)","mon","mon frère."),
      gn("Ce sont ___ parents. (meine)","mes","mes parents."),
      gn("___ amie s'appelle Inès. (meine)","Mon","amie beginnt mit Vokal → mon.")
    ])
  ]
});

D.extend("a1-adjektive", {
  b: [
    D.lz([["Adjektive an Geschlecht und Zahl anpassen","accorder les adjectifs en genre et en nombre"],["die Stellung vor und nach dem Nomen","la place avant ou après le nom"],["Personen und Dinge beschreiben","décrire personnes et objets"],["Farben und Nationalitäten richtig gebrauchen","employer couleurs et nationalités"]]),
    F("Typische Fehler: Adjektive","Erreurs fréquentes : adjectifs",[
      ["des voitures **rouge**","des voitures **rouges**","Plural: +s; rouge hat keine eigene Femininform."],
      ["un **voiture** bleu","une voiture **bleue**","Angleichung: feminin +e."],
      ["une **blanc** robe","une robe **blanche**","Farben stehen hinter dem Nomen."],
      ["un **grand** homme (ein großer, 1,90 m Mann)","un homme **grand** (groß gewachsen) / un grand homme (bedeutend)","Manche Adjektive ändern die Bedeutung je nach Stellung."]
    ]),
    voc("Mehr Adjektive",[["gentil / gentille","nett"],["heureux / heureuse","glücklich"],["fatigué(e)","müde"],["sportif / sportive","sportlich"],["curieux / curieuse","neugierig"],["calme","ruhig"],["drôle","lustig"],["ennuyeux / ennuyeuse","langweilig"]])
  ],
  x: [
    xg("Adjektive hören und üben","Entendre et pratiquer les adjectifs",[
      D.hoer("Ma voisine est très gentille et sportive.","Wie ist die Nachbarin?",["nett und sportlich","ruhig und müde","laut und alt"],0,"gentille, sportive."),
      D.sort(["maskulin","feminin"],[["heureux",0],["gentil",0],["sportif",0],["heureuse",1],["gentille",1],["sportive",1]],"Femininformen."),
      D.diktat("Une petite voiture rouge.","petite vor, rouge nach dem Nomen."),
      gn("Une fille ___ . (heureux)","heureuse","heureuse."),
      gn("Des chaussures ___ . (noir, Plural)","noires","noires."),
      mc("Welcher Satz ist richtig?",["Elle est contente.","Elle est content.","Elle est contentes.","Elle est contents."],0,"contente.")
    ])
  ]
});

D.extend("a1-modalverben", {
  b: [
    D.lz([["pouvoir, vouloir, devoir, savoir konjugieren","conjuguer pouvoir, vouloir, devoir, savoir"],["Modalverb + Infinitiv bilden","former modal + infinitif"],["höflich bitten (je voudrais)","demander poliment (je voudrais)"],["Fähigkeit, Pflicht und Erlaubnis ausdrücken","exprimer capacité, obligation et permission"]]),
    F("Typische Fehler: Modalverben","Erreurs fréquentes : verbes modaux",[
      ["Je peux **de** parler.","Je peux parler.","Nach pouvoir/vouloir/devoir/savoir folgt der Infinitiv direkt, ohne de/à."],
      ["Je **peux** nager (ich habe es gelernt).","Je **sais** nager.","savoir = erlernte Fähigkeit; pouvoir = Möglichkeit/Erlaubnis."],
      ["Tu **doit** partir.","Tu **dois** partir.","devoir: je dois, tu dois, il doit."],
      ["Je **veux** un café, s'il vous plaît. (zu direkt)","Je **voudrais** un café, s'il vous plaît.","Höflich bestellen: je voudrais."]
    ]),
    D.box("Redemittel: Wünsche, Bitten, Erlaubnis",["**Je voudrais un rendez-vous.** – Ich möchte einen Termin.","**Je peux payer par carte ?** – Kann ich mit Karte zahlen?","**Je peux m'asseoir ici ?** – Darf ich mich hier hinsetzen?","**Il est interdit de fumer.** – Rauchen verboten.","**Vous devez signer ici.** – Sie müssen hier unterschreiben."])
  ],
  x: [
    xg("Modalverben hören und anwenden","Entendre et utiliser les modaux",[
      D.hoer("Ici, on ne peut pas se garer. Veuillez continuer.","Was ist hier verboten?",["parken","fahren","gehen"],0,"se garer."),
      D.diktat("Je voudrais un café, s'il vous plaît.","je voudrais."),
      D.sort(["Fähigkeit / Erlaubnis","Pflicht / Verbot"],[["Je peux venir.",0],["Tu peux t'asseoir.",0],["Elle sait nager.",0],["Je dois travailler.",1],["On ne doit pas fumer.",1],["Vous devez attendre.",1]],"Fähigkeit/Erlaubnis oder Pflicht/Verbot."),
      gn("Tu ___ partir. (devoir)","dois","tu dois."),
      gn("Nous ___ venir. (pouvoir)","pouvons","nous pouvons."),
      ord(["Je","voudrais","un","thé","."],"Je voudrais un thé .","höflicher Wunsch.")
    ])
  ]
});

D.extend("a1-tagesablauf", {
  b: [
    D.lz([["den Tagesablauf beschreiben","décrire la journée"],["reflexive Verben (se lever, se laver …) konjugieren","conjuguer les verbes pronominaux"],["Uhrzeiten und Häufigkeit sagen","dire l'heure et la fréquence"],["Gewohnheiten und Ausnahmen ausdrücken","exprimer habitudes et exceptions"]]),
    F("Typische Fehler: Tagesablauf","Erreurs fréquentes : journée",[
      ["Je **lève** à sept heures.","Je **me lève** à sept heures.","reflexiv: me, te, se, nous, vous, se."],
      ["Il se lave **ses** mains.","Il se lave **les** mains.","Körperteile mit bestimmtem Artikel, nicht mit mon/son."],
      ["Je **me couche** à **onze heures** soir.","Je me couche à onze heures **du soir**.","du matin / de l'après-midi / du soir."],
      ["Je me lève tôt **tous les le matin**.","Je me lève tôt **tous les matins**.","tous les jours / matins / soirs."]
    ]),
    D.box("Redemittel: Tagesablauf",["**Je me lève à sept heures.** – Ich stehe um sieben auf.","**Je prends mon petit-déjeuner.** – Ich frühstücke.","**Après le travail, je fais les courses.** – Nach der Arbeit kaufe ich ein.","**Le soir, je regarde la télé.** – Abends sehe ich fern.","**Je me couche vers onze heures.** – Ich gehe gegen elf ins Bett."])
  ],
  x: [
    xg("Tagesablauf hören und sortieren","Écouter et trier la journée",[
      D.hoer("Je me lève à six heures, je prends une douche et je pars à sept heures.","Wann steht die Person auf?",["um sechs Uhr","um sieben Uhr","um acht Uhr"],0,"six heures."),
      D.diktat("Je me couche à onze heures du soir.","du soir."),
      D.sort(["Morgen","Abend"],[["se réveiller",0],["se lever",0],["petit-déjeuner",0],["dîner",1],["regarder la télé",1],["se coucher",1]],"Tageszeit."),
      gn("Il ___ lève à huit heures. (se/me/te)","se","il se lève."),
      gn("Nous ___ couchons tard. (se)","nous","nous nous couchons."),
      mc("Welche Zeitangabe passt: onze heures ___ ?",["du soir","au soir","de matin","par jour"],0,"du soir.")
    ])
  ]
});

D.extend("a1-imperativ", {
  b: [
    D.lz([["Befehle und Bitten mit tu, nous und vous bilden","former ordres et demandes avec tu, nous et vous"],["Verbote und Schilder verstehen","comprendre interdictions et panneaux"],["höflich um etwas bitten","demander quelque chose poliment"],["Anweisungen und Rezepte lesen","lire consignes et recettes"]]),
    F("Typische Fehler: Imperativ","Erreurs fréquentes : impératif",[
      ["**Parles** plus lentement !","**Parle** plus lentement !","-er-Verben: tu-Form ohne -s im Imperativ."],
      ["**Ne pas** parle !","**Ne parle pas !**","Verneinung um das Verb: ne … pas."],
      ["**Me** donne !","**Donne-moi** !","Bejaht: Pronomen nach dem Verb: donne-moi, dis-lui."],
      ["**Sois** pas en retard.","**Ne sois pas** en retard.","Verneinung nie ohne ne."]
    ]),
    D.box("Redemittel: Anweisungen im Alltag",["**Un instant, s'il vous plaît !** – Einen Moment, bitte!","**Attendez ici, s'il vous plaît.** – Warten Sie bitte hier.","**Regardez !** – Schauen Sie!","**Répète, s'il te plaît.** – Wiederhole bitte.","**Asseyez-vous !** – Setzen Sie sich!"])
  ],
  x: [
    xg("Befehle hören und bilden","Entendre et former des ordres",[
      D.hoer("Ouvrez la fenêtre et fermez la porte, s'il vous plaît.","Was soll man schließen?",["die Tür","das Fenster","das Buch"],0,"la porte."),
      D.diktat("Viens vite, s'il te plaît !","viens."),
      D.sort(["tu","vous"],[["Viens !",0],["Écoute !",0],["Parle !",0],["Venez !",1],["Écoutez !",1],["Parlez !",1]],"Imperativformen."),
      gn("___ la fenêtre ! (ouvrir, tu)","Ouvre","Ouvre (ohne -s)."),
      gn("Ne ___ pas ! (partir, tu)","pars","Ne pars pas."),
      mc("Welche Form ist richtig? (vous, faire)",["Faites !","Faisez !","Fait !","Faire !"],0,"Faites.")
    ])
  ]
});

D.extend("a1-praepositionen", {
  b: [
    D.lz([["Orte mit à, en, dans, sur, sous, devant … beschreiben","décrire des lieux avec à, en, dans, sur, sous, devant …"],["à + le = au, de + le = du richtig bilden","former correctement à + le = au, de + le = du"],["Länder und Städte richtig verwenden","employer correctement pays et villes"],["Richtungen erklären","expliquer des directions"]]),
    F("Typische Fehler: Präpositionen","Erreurs fréquentes : prépositions",[
      ["Je vais **à le** cinéma.","Je vais **au** cinéma.","à + le = au; à + les = aux."],
      ["J'habite **à** France.","J'habite **en** France.","Länder: en (f.), au (m.), aux (Pl.); Städte: à."],
      ["Je viens **de le** marché.","Je viens **du** marché.","de + le = du."],
      ["Le livre est **sur** le sac. (im Sack)","Le livre est **dans** le sac.","dans = in, sur = auf."],
      ["Je pars **à** Allemagne.","Je pars **en** Allemagne.","Reise nach Land (f.): en."]
    ]),
    voc("Mehr Präpositionen",[["à côté de","neben"],["entre","zwischen"],["au-dessus de / au-dessous de","oberhalb / unterhalb"],["en face de","gegenüber"],["devant / derrière","vor / hinter"],["près de / loin de","nahe bei / weit von"],["chez","bei (jemandem)"],["jusqu'à","bis"]])
  ],
  x: [
    xg("Präpositionen hören und sortieren","Entendre et trier les prépositions",[
      D.hoer("Le livre est sur la table, à côté de la lampe.","Wo liegt das Buch?",["auf dem Tisch","unter dem Tisch","im Regal"],0,"sur la table."),
      D.sort(["en","au / aux"],[["la France",0],["l'Italie",0],["l'Allemagne",0],["le Canada",1],["le Japon",1],["les États-Unis",1]],"fem. und Vokal: en; mask.: au."),
      D.diktat("Je vais au marché avec Lina.","au = à + le."),
      gn("Je vais ___ boulangerie. (Präposition + Artikel)","à la","à la boulangerie."),
      gn("Il habite ___ Italie. (en/à)","en","Italie ist feminin → en."),
      mc("Welche Präposition passt: Je suis ___ moi.",["chez","à","en","de"],0,"chez moi = bei mir zu Hause.")
    ])
  ]
});

D.extend("a1-essen", {
  b: [
    D.lz([["Essen und Trinken bestellen","commander à manger et à boire"],["den Teilungsartikel (du, de la, des) verwenden","employer l'article partitif (du, de la, des)"],["Mengen und Preise nennen","dire quantités et prix"],["Vorlieben und Abneigungen ausdrücken","exprimer goûts et dégoûts"]]),
    F("Typische Fehler: Essen","Erreurs fréquentes : manger",[
      ["Je mange **de le** pain.","Je mange **du** pain.","de + le = du; Teilungsartikel für Mengen, die man nicht zählt."],
      ["Je n'ai pas **du** lait.","Je n'ai pas **de** lait.","Nach Verneinung: de."],
      ["un kilo **de les** pommes","un kilo **de** pommes","Nach Mengenangaben: de ohne Artikel."],
      ["J'**aime** **du** chocolat.","J'**aime** **le** chocolat.","Vorlieben mit bestimmtem Artikel: j'aime le chocolat."],
      ["Je prends **un** eau.","Je prends **de l'**eau.","Vokal: de l'."]
    ]),
    voc("Mehr zum Essen",[["la carte / le menu","die Speisekarte / das Menü"],["l'entrée / le plat / le dessert","Vorspeise / Hauptgericht / Nachtisch"],["salé / sucré / épicé","salzig / süß / scharf"],["l'addition (f.)","die Rechnung"],["le pourboire","das Trinkgeld"],["le petit-déjeuner / le déjeuner / le dîner","Frühstück / Mittag / Abendessen"],["végétarien(ne)","vegetarisch"],["la portion","die Portion"]])
  ],
  x: [
    xg("Bestellen und hören","Commander et écouter",[
      D.hoer("Je voudrais un steak-frites et un verre d'eau, s'il vous plaît.","Was trinkt die Person?",["Wasser","Wein","Bier"],0,"d'eau."),
      D.hoer("Ça fait douze euros cinquante, s'il vous plaît.","Wie viel kostet es?",["12,50 €","12,15 €","2,50 €"],0,"douze cinquante."),
      D.diktat("L'addition, s'il vous plaît.","l'addition."),
      D.sort(["du","de la","de l'"],[["pain",0],["fromage",0],["soupe",1],["salade",1],["eau",2],["huile",2]],"Teilungsartikel nach Genus/Vokal."),
      gn("Le matin, je prends ___ confiture. (Teilungsartikel, weiblich)","de la","de la confiture."),
      gn("Je ne bois pas ___ café. (Verneinung)","de","Nach Verneinung: de.")
    ])
  ]
});

D.extend("a1-wohnen", {
  b: [
    D.lz([["Zimmer und Möbel benennen","nommer pièces et meubles"],["Wohnung und Lage beschreiben","décrire logement et situation"],["il y a richtig verwenden","employer correctement il y a"],["das Wetter beschreiben","décrire la météo"]]),
    F("Typische Fehler: Wohnen und Wetter","Erreurs fréquentes : logement et météo",[
      ["Il y a **un** cuisine.","Il y a **une** cuisine.","il y a + Nomen: je nach Genus."],
      ["Il **est** froid.","Il **fait** froid.","Wetter: il fait + Adjektiv; es regnet: il pleut."],
      ["J'habite au **première étage**.","J'habite au **premier étage**.","étage ist maskulin."],
      ["Il n'y a **pas un** balcon.","Il n'y a **pas de** balcon.","Nach Verneinung: de."]
    ]),
    voc("Mehr zum Wohnen",[["la chambre / le salon","das Schlafzimmer / das Wohnzimmer"],["la salle de bains / les toilettes","das Bad / die Toilette"],["le balcon / la cave","der Balkon / der Keller"],["l'ascenseur (m.)","der Aufzug"],["les charges (f.)","die Nebenkosten"],["meublé(e)","möbliert"],["la caution","die Kaution"],["déménager","umziehen"]])
  ],
  x: [
    xg("Wohnen hören und sortieren","Écouter et trier (logement)",[
      D.hoer("L'appartement a trois pièces, une cuisine et un balcon. Le loyer est de huit cents euros.","Wie viel kostet die Wohnung?",["800 Euro","380 Euro","1800 Euro"],0,"huit cents."),
      D.sort(["Möbel","Räume"],[["le canapé",0],["l'armoire",0],["le lit",0],["la cuisine",1],["la salle de bains",1],["le couloir",1]],"Möbel oder Räume."),
      D.diktat("L'appartement a un petit balcon.","un petit balcon."),
      gn("Il ___ un lit dans la chambre. (es gibt)","y a","il y a."),
      mc("Was bedeutet „Il fait beau“?",["Das Wetter ist schön.","Er macht schön.","Es regnet.","Es ist kalt."],0,"Schönes Wetter."),
      mc("Was ist la caution?",["die Kaution","die Miete","das Möbelstück","das Zimmer"],0,"Kaution.")
    ])
  ]
});

D.extend("a1-zukunft", {
  b: [
    D.lz([["das futur proche (aller + Infinitiv) bilden","former le futur proche (aller + infinitif)"],["das passé récent (venir de + Infinitiv) bilden","former le passé récent (venir de + infinitif)"],["Pläne und Absichten ausdrücken","exprimer plans et intentions"],["Zeitangaben für Zukunft und Vergangenheit","indications de temps pour futur et passé"]]),
    F("Typische Fehler: Futur proche und Passé récent","Erreurs fréquentes : futur proche et passé récent",[
      ["Je **vais** à manger.","Je **vais manger**.","aller + Infinitiv ohne à."],
      ["Je **viens** manger. (gerade gegessen)","Je **viens de manger**.","venir **de** + Infinitiv = gerade eben."],
      ["Nous **allons pas** partir.","Nous **n'allons pas** partir.","ne … pas um aller."],
      ["Je **suis** aller au cinéma demain.","Je **vais aller** au cinéma demain.","Zukunft: aller + Infinitiv."]
    ]),
    D.box("Redemittel: Pläne und Zeitangaben",["**Demain, je vais travailler.** – Morgen werde ich arbeiten.","**Je viens de rentrer.** – Ich bin gerade heimgekommen.","**Qu'est-ce que tu vas faire ce week-end ?** – Was machst du am Wochenende?","**La semaine prochaine / dans deux jours** – nächste Woche / in zwei Tagen","**Il y a un instant** – vor einem Moment"])
  ],
  x: [
    xg("Zukunft und Vergangenheit hören","Écouter futur et passé",[
      D.hoer("Je viens de finir mon travail. Ce soir, je vais regarder un film.","Was macht die Person heute Abend?",["einen Film sehen","arbeiten","kochen"],0,"Elle va regarder un film."),
      D.diktat("Nous allons partir demain matin.","aller + Infinitiv."),
      D.sort(["futur proche","passé récent"],[["Je vais manger.",0],["Il va partir.",0],["Nous allons voir.",0],["Je viens de manger.",1],["Elle vient d'arriver.",1],["Ils viennent de partir.",1]],"aller → Zukunft; venir de → gerade eben."),
      gn("Elle ___ de partir. (gerade eben, venir)","vient","elle vient de partir."),
      gn("Nous ___ voyager. (Zukunft, aller)","allons","nous allons voyager."),
      mc("Welche Form ist richtig?",["Je vais prendre le train.","Je vais à prendre le train.","Je viens à prendre le train.","Je vais de prendre le train."],0,"aller + Infinitiv.")
    ])
  ]
});

D.extend("a1-metro", {
  b: [
    D.lz([["nach dem Weg fragen und eine Antwort verstehen","demander son chemin et comprendre la réponse"],["Fahrkarten kaufen","acheter des tickets"],["Haltestellen und Linien benennen","nommer arrêts et lignes"],["Durchsagen verstehen","comprendre les annonces"]]),
    D.box("Redemittel: Unterwegs",["**Excusez-moi, pour aller à … ?** – Entschuldigung, wie komme ich nach …?","**Tout droit, puis à gauche.** – Geradeaus, dann links.","**C'est à combien de minutes ?** – Wie viele Minuten ist es?","**Un ticket, s'il vous plaît.** – Eine Fahrkarte, bitte.","**Quelle est la direction ?** – In welche Richtung?"]),
    F("Typische Fehler: Métro und Weg","Erreurs fréquentes : métro et chemin",[
      ["Je prends **le** bus **avec**.","Je prends **le bus**. / Je vais **en** bus.","Verkehrsmittel: en bus, en métro, à pied, à vélo."],
      ["Vous allez **tout droite**.","Vous allez **tout droit**.","tout droit ist unveränderlich."],
      ["Je **descends** à **le** Châtelet.","Je descends **à** Châtelet.","Stationsnamen stehen meist ohne Artikel."],
      ["**Prenez à gauche** la rue.","**Tournez à gauche** dans la rue.","tourner à gauche/droite."]
    ])
  ],
  x: [
    xg("Durchsagen und Weg hören","Écouter annonces et chemin",[
      D.hoer("Attention, le métro direction Mairie des Lilas est à quai.","Wohin fährt die Métro?",["Mairie des Lilas","République","Châtelet"],0,"Mairie des Lilas."),
      D.hoer("Prenez la deuxième rue à droite, puis tout droit jusqu'à la gare.","Wo ist der Bahnhof?",["zweite Straße rechts, dann geradeaus","erste Straße links","gleich vorne"],0,"deuxième rue à droite."),
      D.diktat("Pour aller à la gare, s'il vous plaît ?","pour aller à …"),
      D.sort(["Richtung","Verkehrsmittel"],[["à gauche",0],["tout droit",0],["à droite",0],["le bus",1],["le métro",1],["le tram",1]],"Wegangaben oder Verkehrsmittel."),
      gn("Il faut tourner à ___ . (rechts)","droite","droite."),
      mc("Was heißt „Correspondance“?",["Umsteigen","Aussteigen","Ticket","Ausgang"],0,"Umstieg.")
    ])
  ]
});

D.extend("a1-corps", {
  b: [
    D.lz([["Körperteile benennen","nommer les parties du corps"],["sagen, was wehtut (avoir mal à …)","dire ce qui fait mal (avoir mal à …)"],["einen Arzttermin vereinbaren","prendre rendez-vous chez le médecin"],["Ratschläge des Arztes verstehen","comprendre les conseils du médecin"]]),
    F("Typische Fehler: Körper und Arzt","Erreurs fréquentes : corps et médecin",[
      ["Je **suis** mal à la tête.","J'**ai** mal à la tête.","avoir mal à + Artikel."],
      ["J'ai mal **à le** dos.","J'ai mal **au** dos.","à + le = au."],
      ["Je **suis** de la fièvre.","J'**ai** de la fièvre.","avoir de la fièvre, la toux."],
      ["Je vais **à le** médecin.","Je vais **chez le** médecin.","chez + Person."]
    ]),
    voc("Mehr beim Arzt",[["le rendez-vous","der Termin"],["l'ordonnance (f.)","das Rezept"],["le comprimé","die Tablette"],["la carte vitale","die Versichertenkarte"],["l'allergie (f.)","die Allergie"],["le vaccin","der Impfstoff / die Impfung"],["la salle d'attente","der Wartebereich"],["Bon rétablissement !","Gute Besserung!"]])
  ],
  x: [
    xg("Beim Arzt hören","Écouter chez le médecin",[
      D.hoer("Prenez ces comprimés trois fois par jour, après les repas.","Wann nimmt man die Tabletten?",["nach dem Essen","vor dem Essen","nur abends"],0,"après les repas."),
      D.hoer("J'ai de la fièvre et mal à la gorge depuis deux jours.","Seit wann ist die Person krank?",["seit zwei Tagen","seit zwei Wochen","seit gestern"],0,"depuis deux jours."),
      D.diktat("J'ai mal à la tête.","mal à la tête."),
      D.sort(["Kopf","Beine und Arme"],[["le nez",0],["l'oreille",0],["la bouche",0],["le genou",1],["le pied",1],["la main",1]],"Körperteile sortieren."),
      gn("J'ai mal ___ dos. (Präposition + Artikel)","au","au dos."),
      mc("Was sagt man zu einem Kranken?",["Bon rétablissement !","Bon appétit !","Bon voyage !","Bonne nuit !"],0,"Gute Besserung.")
    ])
  ]
});

D.extend("a1-vetements", {
  b: [
    D.lz([["Kleidung und Farben benennen","nommer vêtements et couleurs"],["im Geschäft nach Größe und Preis fragen","demander taille et prix au magasin"],["sagen, ob etwas passt","dire si quelque chose va"],["bar oder mit Karte bezahlen","payer en espèces ou par carte"]]),
    F("Typische Fehler: Kleidung","Erreurs fréquentes : vêtements",[
      ["une jupe **bleu**","une jupe **bleue**","Farbadjektive gleichen sich an (außer orange, marron)."],
      ["Je **mets** mon veste.","Je mets **ma** veste.","feminin: ma veste."],
      ["Cette veste est **trop petit**.","Cette veste est **trop petite**.","Angleichung."],
      ["Ça **va** bien mon.","Ça me **va** bien.","aller bien à qn: ça me va."]
    ]),
    D.box("Redemittel: Beim Einkaufen",["**Vous l'avez en taille M ?** – Haben Sie das in M?","**Je peux l'essayer ?** – Kann ich es anprobieren?","**C'est trop grand pour moi.** – Es ist mir zu groß.","**Vous l'avez en bleu ?** – Haben Sie es in Blau?","**Je le prends.** – Ich nehme es."])
  ],
  x: [
    xg("Kleidung hören und sortieren","Écouter et trier les vêtements",[
      D.hoer("Je cherche une veste chaude, taille M, de préférence noire.","Welche Farbe möchte die Person?",["schwarz","blau","grau"],0,"noire."),
      D.diktat("Ce pantalon est trop petit.","trop petit."),
      D.sort(["Oberkörper","Beine und Füße"],[["la chemise",0],["le pull",0],["la veste",0],["le pantalon",1],["les chaussettes",1],["les chaussures",1]],"Wo trägt man es?"),
      gn("Cette robe est trop ___ . (nicht groß)","petite","trop petite."),
      mc("Welche Farbe hat Schnee?",["blanc","noir","rouge","vert"],0,"blanc."),
      mc("Was sagt man an der Kasse?",["Je paie par carte.","Je dors par carte.","Je mange par carte.","Je vais par carte."],0,"payer par carte.")
    ])
  ]
});

D.extend("a1-telephone", {
  b: [
    D.lz([["sich am Telefon melden und verabschieden","se présenter au téléphone et prendre congé"],["einen Termin vereinbaren","fixer un rendez-vous"],["Namen und Nummern buchstabieren","épeler noms et numéros"],["ein einfaches Formular ausfüllen","remplir un formulaire simple"]]),
    F("Typische Fehler: Telefon und Formulare","Erreurs fréquentes : téléphone et formulaires",[
      ["**Allô ?** (im Büro)","**Bonjour, ici Martin.** / **Cabinet Weber, bonjour.**","Im Beruf: Name nennen."],
      ["Je voudrais **avoir** un rendez-vous.","Je voudrais **prendre** rendez-vous.","prendre rendez-vous."],
      ["Date : **1992/11/06**","Date : **06/11/1992**","Frankreich: Tag/Monat/Jahr."],
      ["**Restez** le téléphone.","**Ne quittez pas.**","Am Telefon: Ne quittez pas = bitte bleiben Sie dran."]
    ]),
    voc("Mehr zu Anruf und Formular",[["le nom de famille / le prénom","Nachname / Vorname"],["la date de naissance","das Geburtsdatum"],["le code postal","die Postleitzahl"],["l'adresse (f.)","die Adresse"],["rappeler","zurückrufen"],["laisser un message","eine Nachricht hinterlassen"],["en majuscules","in Großbuchstaben"],["cocher la case","das Kästchen ankreuzen"]])
  ],
  x: [
    xg("Telefon hören und schreiben","Écouter et écrire (téléphone)",[
      D.hoer("Bonjour, ici le cabinet Weber. Vous avez rendez-vous mardi à dix heures.","Wann ist der Termin?",["Dienstag, 10 Uhr","Montag, 10 Uhr","Dienstag, 12 Uhr"],0,"mardi à dix heures."),
      D.diktat("Je voudrais prendre rendez-vous.","prendre rendez-vous."),
      D.sort(["Person","Adresse"],[["le prénom",0],["le nom",0],["la date de naissance",0],["la rue",1],["le numéro",1],["le code postal",1]],"Formularfelder."),
      gn("Ne ___ pas ! (bleiben Sie dran, quitter, vous-Form)","quittez","Ne quittez pas."),
      mc("Was heißt am Telefon *Ne quittez pas !* ?",["Bleiben Sie dran!","Legen Sie auf!","Sprechen Sie lauter!","Rufen Sie später an!"],0,"ne pas quitter = in der Leitung bleiben."),
      mc("Wie sagt man „Auf Wiederhören“ am Telefon?",["Au revoir","Bonne nuit","Bonjour","Salut les amis"],0,"Au revoir (auch am Telefon).")
    ])
  ]
});

D.extend("a1-einkaufen", {
  b: [
    D.lz([["Preise und Mengen verstehen","comprendre prix et quantités"],["im Laden und auf dem Markt einkaufen","faire ses courses en magasin et au marché"],["mit Bargeld oder Karte zahlen","payer en espèces ou par carte"],["Sonderangebote und Preise vergleichen","comparer promotions et prix"]]),
    F("Typische Fehler: Einkaufen","Erreurs fréquentes : courses",[
      ["un kilo **de les** pommes","un kilo **de** pommes","Nach Mengen: de ohne Artikel."],
      ["**Combien** coûtent ça ?","**Combien** ça coûte ? / **C'est combien ?**","Preisfrage: c'est combien ?"],
      ["Je voudrais **cent grammes de** le jambon.","Je voudrais **cent grammes de** jambon.","de + Nomen ohne Artikel."],
      ["Je paie **avec** carte.","Je paie **par** carte.","payer par carte / en espèces (oder: avec ma carte)."]
    ]),
    D.box("Redemittel: Beim Einkaufen",["**C'est combien ?** – Was kostet das?","**Je voudrais un kilo de pommes.** – Ich möchte ein Kilo Äpfel.","**Vous avez de la monnaie ?** – Haben Sie Kleingeld?","**Je paie par carte.** – Ich zahle mit Karte.","**C'est tout, merci.** – Das ist alles, danke."])
  ],
  x: [
    xg("Einkaufen hören und üben","Écouter et pratiquer les courses",[
      D.hoer("Ça fait trois euros quarante, s'il vous plaît.","Wie viel kostet es?",["3,40 €","3,14 €","4,30 €"],0,"trois quarante."),
      D.diktat("Je voudrais un kilo de pommes, s'il vous plaît.","un kilo de pommes."),
      D.sort(["Obst und Gemüse","Fleisch und Milchprodukte"],[["les pommes",0],["les carottes",0],["les tomates",0],["le jambon",1],["le fromage",1],["le lait",1]],"Warengruppen."),
      gn("Je voudrais un kilo ___ pommes. (nach der Mengenangabe)","de","de ohne Artikel."),
      mc("Was sagt man, wenn man fertig ist?",["C'est tout, merci.","Bon appétit.","À demain.","Pas de problème."],0,"C'est tout."),
      mc("Welche Zahlungsart ist „par carte“?",["mit Karte","bar","mit Scheck","gar nicht"],0,"mit Karte.")
    ])
  ]
});
})();
