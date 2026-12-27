// Englischkurs A1 – Am Telefon: Anrufe, Nachrichten, Buchstabieren, Telefonnummern (Erklärungen DE / FR / EN-Immersion)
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
var mat = function(rows){ return D.mat(rows.map(function(r){ return [t(r[0], r[0], r[0]), t(r[1], r[2], r[3])]; })); };

D.add({ id: "a1-phone", lv: "A1",
  t: ttl("On the phone: calls, messages and spelling", "Am Telefon: Anrufe, Nachrichten und Buchstabieren", "Au téléphone : appels, messages et épellation"),
  s: ttl("Answer a call, ask for someone, take a message, spell a name, say a phone number and write a short text.", "Einen Anruf annehmen, nach jemandem fragen, eine Nachricht notieren, einen Namen buchstabieren, eine Telefonnummer sagen und eine kurze SMS schreiben.", "Répondre à un appel, demander quelqu'un, noter un message, épeler un nom, dire un numéro de téléphone et écrire un court SMS."),
  k: "phone telephone call ring mobile text message spell alphabet number voicemail hold on speak to take a message telefon anrufen handy nachricht sms buchstabieren telefonnummer téléphone appeler portable message épeler numéro",
  b: [
    story(["A call for Isla", "Ein Anruf für Isla", "Un appel pour Isla"], [
      ["One morning Isla goes to the post office, and Oratio is alone in the shop. At ten o’clock the phone rings. His hands are cold, but he picks it up. 'Hello, Charing Cross Books, Oratio speaking. Can I help you?' – 'Good morning. It’s Mr Lewis. Could I speak to Isla, please?' – 'I’m sorry, she isn’t here. She’s at the post office. Can I take a message?' – 'Yes, please. Tell her I’m coming for my book at four o’clock.' – 'Of course. Could you spell your name, please?' – 'L-E-W-I-S. And my number is oh seven seven double oh, nine oh oh, one two three.' – 'Thank you, Mr Lewis. Goodbye.'",
       "Eines Morgens geht Isla zur Post, und Oratio ist allein im Laden. Um zehn Uhr klingelt das Telefon. Seine Hände sind kalt, aber er nimmt ab. „Hello, Charing Cross Books, Oratio speaking. Can I help you?“ – „Guten Morgen. Hier ist Mr Lewis. Könnte ich bitte mit Isla sprechen?“ – „Es tut mir leid, sie ist nicht hier. Sie ist bei der Post. Soll ich etwas ausrichten?“ – „Ja, bitte. Sagen Sie ihr, dass ich um vier Uhr mein Buch abhole.“ – „Gern. Könnten Sie Ihren Namen buchstabieren?“ – „L-E-W-I-S. Und meine Nummer ist null sieben sieben null null, neun null null, eins zwei drei.“ – „Danke, Mr Lewis. Auf Wiederhören.“",
       "Un matin, Isla va à la poste et Oratio est seul à la boutique. À dix heures, le téléphone sonne. Ses mains sont froides, mais il décroche. « Hello, Charing Cross Books, Oratio speaking. Can I help you? » – « Bonjour. C'est M. Lewis. Pourrais-je parler à Isla, s'il vous plaît ? » – « Je suis désolé, elle n'est pas là. Elle est à la poste. Puis-je prendre un message ? » – « Oui, s'il vous plaît. Dites-lui que je viens chercher mon livre à quatre heures. » – « Bien sûr. Pourriez-vous épeler votre nom ? » – « L-E-W-I-S. Et mon numéro est zéro sept sept zéro zéro, neuf zéro zéro, un deux trois. » – « Merci, M. Lewis. Au revoir. »"],
      ["Oratio writes everything on a yellow note: the name, the time and the number. When Isla comes back, he gives her the note. 'Mr Lewis phoned at ten,' he says. 'He’s coming for his book at four.' Isla reads the note and smiles. 'Your first phone call, and no mistakes!' – 'One mistake,' says Oratio. 'I nearly said: Who are you? Then I remembered: Who’s calling, please?' – 'That’s much better,' laughs Isla. 'Now we have until four o’clock to find the book from Edinburgh.'",
       "Oratio schreibt alles auf einen gelben Zettel: den Namen, die Uhrzeit und die Nummer. Als Isla zurückkommt, gibt er ihr den Zettel. „Mr Lewis hat um zehn angerufen“, sagt er. „Er holt um vier sein Buch ab.“ Isla liest den Zettel und lächelt. „Dein erster Anruf, und kein einziger Fehler!“ – „Ein Fehler“, sagt Oratio. „Ich hätte fast gesagt: Who are you? Dann ist mir eingefallen: Who’s calling, please?“ – „Das ist viel besser“, lacht Isla. „Jetzt haben wir bis vier Uhr Zeit, das Buch aus Edinburgh zu finden.“",
       "Oratio note tout sur un papier jaune : le nom, l'heure et le numéro. Quand Isla revient, il lui donne le papier. « M. Lewis a appelé à dix heures », dit-il. « Il vient chercher son livre à quatre heures. » Isla lit le papier et sourit. « Ton premier appel, et pas une seule faute ! » – « Une faute », dit Oratio. « J'ai failli dire : Who are you ? Puis je me suis souvenu : Who's calling, please ? » – « C'est bien mieux », rit Isla. « Maintenant, nous avons jusqu'à quatre heures pour trouver le livre d'Édimbourg. »"]
    ], t("→ A yellow note, a phone number and a first call without a real mistake – at four o’clock Mr Lewis is coming for his book.", "→ Ein gelber Zettel, eine Telefonnummer und ein erster Anruf ohne echten Fehler – um vier Uhr kommt Mr Lewis wegen seines Buches.", "→ Un papier jaune, un numéro de téléphone et un premier appel sans vraie faute – à quatre heures, M. Lewis vient chercher son livre.")),

    h("Answering and making a call", "Einen Anruf annehmen und selbst anrufen", "Répondre à un appel et appeler"),
    p("On the phone English uses short, polite sentences. You do not say **I am Oratio** – you say **It’s Oratio** or **This is Oratio**. At work you give the name of the shop or the firm first.", "Am Telefon benutzt Englisch kurze, höfliche Sätze. Du sagst nicht **I am Oratio**, sondern **It’s Oratio** oder **This is Oratio**. In der Arbeit nennst du zuerst den Namen des Ladens oder der Firma.", "Au téléphone, l'anglais utilise des phrases courtes et polies. On ne dit pas **I am Oratio**, mais **It's Oratio** ou **This is Oratio**. Au travail, on donne d'abord le nom de la boutique ou de l'entreprise."),
    tb([["Situation", "Situation", "Situation"], ["What you say", "Was du sagst", "Ce que tu dis"]], [
      [["You answer at work", "Du nimmst bei der Arbeit ab", "Tu réponds au travail"], "Hello, Charing Cross Books, Oratio speaking."],
      [["You answer at home", "Du nimmst zu Hause ab", "Tu réponds chez toi"], "Hello?  /  Hi, it’s Oratio."],
      [["You call and say who you are", "Du rufst an und nennst deinen Namen", "Tu appelles et tu dis qui tu es"], "Hello, it’s Oratio. / This is Oratio Koevi."],
      [["You ask for a person", "Du fragst nach einer Person", "Tu demandes une personne"], "Could I speak to Isla, please?"],
      [["You ask who is calling", "Du fragst, wer anruft", "Tu demandes qui appelle"], "Who’s calling, please?"],
      [["You ask someone to wait", "Du bittest zu warten", "Tu demandes d'attendre"], "Hold on, please. / One moment, please."],
      [["You connect the call", "Du verbindest weiter", "Tu passes la communication"], "I’ll put you through."],
      [["The person is not there", "Die Person ist nicht da", "La personne n'est pas là"], "I’m sorry, she isn’t here."],
      [["You give the reason", "Du nennst den Grund", "Tu donnes la raison"], "I’m calling about my order."],
      [["You end the call", "Du beendest das Gespräch", "Tu termines l'appel"], "Thanks for calling. Goodbye. / Speak soon. Bye!"]]),
    ex([["Hello, it’s Oratio. Could I speak to Mr Bell, please?", "Hallo, hier ist Oratio. Könnte ich bitte mit Mr Bell sprechen?", "Bonjour, c'est Oratio. Pourrais-je parler à M. Bell, s'il vous plaît ?"],
        ["Who’s calling, please? – It’s Isla Hartley.", "Wer ruft bitte an? – Hier ist Isla Hartley.", "Qui est à l'appareil, s'il vous plaît ? – C'est Isla Hartley."],
        ["Hold on, please. I’ll put you through.", "Einen Moment, bitte. Ich verbinde Sie.", "Un instant, s'il vous plaît. Je vous passe la communication."],
        ["I’m calling about the green book.", "Ich rufe wegen des grünen Buches an.", "J'appelle à propos du livre vert."]]),
    warn("**Who are you?** sounds rude on the phone. Say **Who’s calling, please?** And do not say **I am …** – say **It’s …** or **This is …**. In Britain a mobile is a **mobile (phone)**; **cell phone** is American.", "**Who are you?** klingt am Telefon unhöflich. Sag **Who’s calling, please?** Und sag nicht **I am …**, sondern **It’s …** oder **This is …**. Falle: **Handy** ist kein englisches Wort – es heißt **mobile (phone)**. Und „jemanden anrufen“ ohne Präposition: **I’ll phone you** (nicht „phone to you“).", "**Who are you ?** est impoli au téléphone. Dis **Who's calling, please ?** Et ne dis pas **I am …**, mais **It's …** ou **This is …**. Piège : on ne dit pas « allô », mais **hello**. Et « appeler quelqu'un » se dit sans préposition : **I'll phone you** (pas « phone to you »)."),

    h("Numbers and letters", "Zahlen und Buchstaben", "Chiffres et lettres"),
    p("You often have to say a number or spell a name. Say phone numbers digit by digit. **0** is usually **oh** (not “zero”). Two equal digits in a row are **double**: 55 = **double five**.", "Oft musst du eine Nummer sagen oder einen Namen buchstabieren. Telefonnummern sagst du Ziffer für Ziffer. Die **0** heißt meistens **oh** (nicht „zero“). Zwei gleiche Ziffern hintereinander heißen **double**: 55 = **double five**.", "On doit souvent dire un numéro ou épeler un nom. Les numéros de téléphone se disent chiffre par chiffre. Le **0** se dit en général **oh** (pas « zero »). Deux chiffres identiques de suite se disent **double** : 55 = **double five**."),
    tb([["Written", "Geschrieben", "Écrit"], ["Said", "Gesagt", "Dit"]], [
      ["020 7946 0321", "oh two oh, seven nine four six, oh three two one"],
      ["07700 900123", "oh seven seven double oh, nine oh oh, one two three"],
      ["020 7946 0155", "oh two oh, seven nine four six, oh one double five"],
      ["999", "nine nine nine (the emergency number in Britain; 112 also works)"]]),
    p("To spell a name you say the **letters of the English alphabet**. Learn them in groups with the same sound:", "Zum Buchstabieren eines Namens sagst du die **Buchstaben des englischen Alphabets**. Lerne sie in Gruppen mit demselben Klang:", "Pour épeler un nom, on dit les **lettres de l'alphabet anglais**. Apprends-les par groupes de même son :"),
    tb([["Sound", "Klang", "Son"], ["Letters", "Buchstaben", "Lettres"]], [
      ["ay", "A – H – J – K"],
      ["ee", "B – C – D – E – G – P – T – V"],
      ["eh", "F – L – M – N – S – X – Z"],
      ["eye", "I – Y"],
      ["oh", "O"],
      ["you / oo", "Q – U – W"],
      ["ar", "R"]]),
    tip("In Britain **Z** is “zed” (in the USA “zee”). Two equal letters are **double**: Hartley is H-A-R-T-L-E-Y, Hill is H-I-double L. If a letter is hard to hear, say a name with it: **M for Mary, N for Nancy**.", "In Großbritannien heißt **Z** „zed“ (in den USA „zee“). Zwei gleiche Buchstaben heißen **double**: Hill = H-I-double L. Wenn ein Buchstabe schwer zu hören ist, nenne einen Namen dazu: **M for Mary, N for Nancy**.", "En Grande-Bretagne, **Z** se dit « zed » (aux États-Unis « zee »). Deux lettres identiques se disent **double** : Hill = H-I-double L. Si une lettre est difficile à entendre, ajoute un prénom : **M for Mary, N for Nancy**."),

    h("Taking and leaving a message", "Eine Nachricht annehmen und hinterlassen", "Prendre et laisser un message"),
    tb([["When", "Wann", "Quand"], ["Phrase", "Satz", "Phrase"]], [
      [["Taking a message", "Nachricht annehmen", "Prendre un message"], "Can I take a message?"],
      [["Leaving a message", "Nachricht hinterlassen", "Laisser un message"], "Could you tell her I called? / Could you ask him to call me back?"],
      [["Not understood", "Nicht verstanden", "Pas compris"], "Could you repeat that, please? / Could you speak more slowly?"],
      [["Bad line", "Schlechte Verbindung", "Mauvaise ligne"], "Sorry, the line is bad. I can’t hear you."],
      [["Wrong person", "Falsche Nummer", "Mauvais numéro"], "Sorry, wrong number."],
      [["Later", "Später", "Plus tard"], "I’ll call you back later. / I’ll ring you tomorrow."],
      [["Voicemail", "Mailbox", "Messagerie"], "Please leave a message after the tone."]]),
    p("**Call**, **phone** and **ring** all mean the same in Britain. **Ring** is very common in speech: **I’ll ring you tonight.** After these verbs you say the person directly: **call her**, **phone him**, **ring us** – no **to**.", "**Call**, **phone** und **ring** bedeuten in Großbritannien dasselbe. **Ring** ist in der Alltagssprache sehr häufig: **I’ll ring you tonight.** Nach diesen Verben steht die Person direkt: **call her**, **phone him**, **ring us** – ohne **to**.", "**Call**, **phone** et **ring** veulent dire la même chose en Grande-Bretagne. **Ring** est très courant à l'oral : **I'll ring you tonight.** Après ces verbes, la personne vient directement : **call her**, **phone him**, **ring us** – sans **to**."),
    ex([["Can I take a message? – Yes, please. Tell her I called.", "Soll ich etwas ausrichten? – Ja, bitte. Sagen Sie ihr, dass ich angerufen habe.", "Puis-je prendre un message ? – Oui, s'il vous plaît. Dites-lui que j'ai appelé."],
        ["Could you repeat that, please? The line is bad.", "Könnten Sie das bitte wiederholen? Die Verbindung ist schlecht.", "Pourriez-vous répéter, s'il vous plaît ? La ligne est mauvaise."],
        ["Sorry, wrong number. – No problem. Goodbye.", "Entschuldigung, falsch verbunden. – Kein Problem. Auf Wiederhören.", "Désolé, mauvais numéro. – Pas de problème. Au revoir."],
        ["I’ll ring you back in ten minutes.", "Ich rufe dich in zehn Minuten zurück.", "Je te rappelle dans dix minutes."]]),

    h("Text messages", "Kurze Nachrichten (SMS)", "Messages courts (SMS)"),
    p("A text message is short and friendly. Friends say **Hi Isla**, a stranger gets **Dear Mr Lewis**. People use short forms, but only with friends:", "Eine SMS ist kurz und freundlich. Freunde schreibst du mit **Hi Isla** an, einen Fremden mit **Dear Mr Lewis**. Man benutzt Kurzformen, aber nur unter Freunden:", "Un SMS est court et amical. À un ami on écrit **Hi Isla**, à un inconnu **Dear Mr Lewis**. On utilise des abréviations, mais seulement entre amis :"),
    tb([["Short form", "Kurzform", "Abréviation"], ["Means", "Bedeutung", "Sens"]], [
      ["pls", "please"],
      ["thx", "thanks"],
      ["omw", "on my way"],
      ["BTW", "by the way"],
      ["ASAP", "as soon as possible"]]),
    ex([["Running ten minutes late. Can you open the shop, pls?", "Ich komme zehn Minuten später. Kannst du bitte den Laden öffnen?", "Je suis en retard de dix minutes. Peux-tu ouvrir la boutique, s'il te plaît ?"],
        ["No problem. I’m already here. Thx for the message!", "Kein Problem. Ich bin schon da. Danke für die Nachricht!", "Pas de problème. Je suis déjà là. Merci pour le message !"],
        ["Where are you? – Omw, see you in five minutes.", "Wo bist du? – Bin unterwegs, bis in fünf Minuten.", "Où es-tu ? – J'arrive, à dans cinq minutes."]]),
    tip("Do not use short forms like **pls** or **thx** in a letter or an email to a shop, a doctor or an office. There write **please** and **thank you**.", "Benutze Kurzformen wie **pls** oder **thx** nicht in einem Brief oder einer E-Mail an ein Geschäft, einen Arzt oder ein Amt. Dort schreibst du **please** und **thank you**.", "N'utilise pas d'abréviations comme **pls** ou **thx** dans une lettre ou un e-mail à un magasin, un médecin ou une administration. Là, écris **please** et **thank you**."),
    voc(["Phone words", "Wörter rund ums Telefon", "Mots du téléphone"], [["a mobile (phone)", "ein Handy", "un portable"], ["a phone number", "eine Telefonnummer", "un numéro de téléphone"], ["a call", "ein Anruf", "un appel"], ["a (text) message", "eine Nachricht / SMS", "un message / un SMS"], ["voicemail", "die Mailbox", "la messagerie vocale"], ["a charger", "ein Ladegerät", "un chargeur"], ["the battery", "der Akku", "la batterie"], ["the signal", "der Empfang", "le réseau"], ["to ring", "klingeln / anrufen", "sonner / appeler"], ["to pick up", "abnehmen", "décrocher"], ["to hang up", "auflegen", "raccrocher"], ["to call back", "zurückrufen", "rappeler"], ["a wrong number", "eine falsche Nummer", "un mauvais numéro"]]),
    D.fehler(ttl("Typical mistakes", "Typische Fehler", "Erreurs typiques"), g === "en" ? [] : g === "fr"
      ? [["I am Oratio. (au téléphone)", "It's Oratio. / This is Oratio.", "Au téléphone : It's … ou This is …, pas I am."], ["Can I speak at Isla?", "Could I speak to Isla?", "On parle to quelqu'un, pas at."], ["I wait your call.", "I'm waiting for your call.", "wait for + quelqu'un / quelque chose."], ["Who are you?", "Who's calling, please?", "Plus poli au téléphone."]]
      : [["I am Oratio. (am Telefon)", "It's Oratio. / This is Oratio.", "Am Telefon: It's … oder This is …, nicht I am."], ["my Handy", "my mobile", "Handy ist kein englisches Wort."], ["I phone to you tonight.", "I'll phone you tonight.", "Nach phone / call / ring steht keine Präposition."], ["Who are you?", "Who's calling, please?", "Höflicher am Telefon."]])
  ],
  x: [
    xg(["About the story", "Zur Geschichte", "Sur l'histoire"], [
      tf(["Isla answers the phone at ten o’clock.", "Isla nimmt um zehn Uhr das Telefon ab.", "Isla répond au téléphone à dix heures."], false, ["No: Oratio answers. Isla is at the post office.", "Nein: Oratio nimmt ab. Isla ist bei der Post.", "Non : c'est Oratio qui répond. Isla est à la poste."]),
      tf(["Mr Lewis wants to collect his book at four o’clock.", "Mr Lewis möchte sein Buch um vier Uhr abholen.", "M. Lewis veut venir chercher son livre à quatre heures."], true, ["Yes.", "Ja.", "Oui."]),
      mc(["Where is Isla at ten o’clock?", "Wo ist Isla um zehn Uhr?", "Où est Isla à dix heures ?"], ["at the library", "at the post office", "in Brighton", "at the market"], 1, ["She is at the post office.", "Sie ist bei der Post.", "Elle est à la poste."])
    ]),
    xg(["On the phone", "Am Telefon", "Au téléphone"], [
      gap("Hello, Charing Cross Books, Oratio ___.", ["speaking"], pr("speaking.", "speaking.", "speaking.")),
      gap("Hello, ___ Oratio.", ["it's", "it’s", "it is", "this is"], pr("it's / this is.", "it's / this is.", "it's / this is.")),
      gap("___ I speak to Isla, please?", ["Could", "Can"], pr("Could / Can.", "Could / Can.", "Could / Can.")),
      gap("I’m sorry, she ___ here.", ["isn't", "isn’t", "is not"], pr("isn't.", "isn't.", "isn't.")),
      gap("Can I ___ a message?", ["take"], pr("take.", "take.", "take.")),
      gap("Hold ___, please.", ["on"], pr("on.", "on.", "on.")),
      gap("I’m ___ about my order.", ["calling", "phoning", "ringing"], pr("calling.", "calling.", "calling.")),
      gap("___ you spell your name, please?", ["Could", "Can"], pr("Could / Can.", "Could / Can.", "Could / Can.")),
      gap("I’ll ___ you back later.", ["call", "ring", "phone"], pr("call / ring / phone – no to.", "call / ring / phone – ohne to.", "call / ring / phone – sans to.")),
      gap("Say 07700: oh seven seven double ___.", ["oh", "zero", "o"], pr("0 = oh.", "0 = oh.", "0 = oh."))
    ]),
    xg(["Numbers, letters and messages", "Zahlen, Buchstaben und Nachrichten", "Chiffres, lettres et messages"], [
      mc(["How do you say 55 in a phone number?", "Wie sagst du 55 in einer Telefonnummer?", "Comment dit-on 55 dans un numéro de téléphone ?"], ["five and five", "double five", "fifty-five times", "two fives"], 1, ["double five.", "double five.", "double five."]),
      mc(["Which question is polite on the phone?", "Welche Frage ist am Telefon höflich?", "Quelle question est polie au téléphone ?"], ["Who are you?", "What is your name now?", "Who’s calling, please?", "Tell me who."], 2, ["Who’s calling, please?", "Who’s calling, please?", "Who’s calling, please?"]),
      mc(["In Britain the letter Z is said …", "In Großbritannien spricht man den Buchstaben Z …", "En Grande-Bretagne, la lettre Z se dit …"], ["zee", "zed", "set", "zay"], 1, ["zed (zee is American).", "zed (zee ist amerikanisch).", "zed (zee est américain)."]),
      mc(["What does “thx” mean?", "Was bedeutet „thx“?", "Que veut dire « thx » ?"], ["think", "thanks", "this", "thirty"], 1, ["thx = thanks.", "thx = thanks.", "thx = thanks."]),
      mc(["“Sorry, wrong number” means …", "„Sorry, wrong number“ bedeutet …", "« Sorry, wrong number » veut dire …"], ["I called the wrong number.", "The number is too long.", "I can’t hear you.", "Please call back."], 0, ["You called the wrong number.", "Du hast die falsche Nummer gewählt.", "Vous avez appelé le mauvais numéro."]),
      mc(["Which sentence is correct?", "Welcher Satz ist richtig?", "Quelle phrase est correcte ?"], ["I’ll phone to you.", "I’ll phone you.", "I’ll phone at you.", "I phone you to."], 1, ["phone + person, no to.", "phone + Person, ohne to.", "phone + personne, sans to."]),
      mat([["Hold on, please.", "Wait a moment, please.", "Einen Moment, bitte.", "Un instant, s'il vous plaît."], ["Could you repeat that?", "Say it again, please.", "Wiederholen Sie das bitte.", "Répétez, s'il vous plaît."], ["Wrong number", "You called the wrong person.", "Falsch verbunden", "Mauvais numéro"], ["I’ll ring you back.", "I’ll call you again later.", "Ich rufe zurück.", "Je te rappelle."], ["omw", "on my way", "unterwegs", "j'arrive"], ["pls", "please", "bitte", "s'il te plaît"]])
    ])
  ]
});

// Reihenfolge der Geschichte: Das Telefongespräch kommt vor dem Kapitel „Gerade jetzt“ (Present Continuous)
(function(L){ var a = -1, b = -1; L.forEach(function(x, i){ if (x.id === "a1-phone") a = i; if (x.id === "a1-present-continuous") b = i; }); if (a > b && b > -1) L.splice(b, 0, L.splice(a, 1)[0]); })(D.lessons);

})();
