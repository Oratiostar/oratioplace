// Weihnachtswelt – Zeilen für das Namensgedicht (Akrostichon). Jede Zeile beginnt mit ihrem Buchstaben; Stile: h = herzlich, l = lustig, b = besinnlich.
(function(){
"use strict";
var XD = window.XD = window.XD || {};
function sp(s){ return s.split("|"); }
XD.PO = {
de: {
h: sp("Alle, die ich liebe, sind heute bei mir.|An dich denke ich besonders gern.|Aus ganzem Herzen: frohe Weihnachten!|Ach, wie schön, dass es dich gibt.|"+
"Bei dir fühlt sich Weihnachten wie Zuhause an.|Bleib so, wie du bist – das ist ein Geschenk.|Bald sitzen wir alle beisammen.|Besser als jedes Päckchen: du.|"+
"Christbaumlicht und dein Lachen – mehr braucht es nicht.|Charmant wie du ist nur der Duft von Zimt.|Chorgesang, Kerzenschein und du: perfekt.|Cousins, Kekse, Kerzen – und du mittendrin.|"+
"Danke für alles in diesem Jahr.|Deine Wärme macht den Winter weich.|Dein Lächeln ist mein schönstes Licht.|Du gehörst zu Weihnachten wie die Kerzen.|"+
"Es ist schön, dich zu haben.|Eine Umarmung von mir – extra groß.|Endlich Zeit füreinander.|Ein Licht für dich, damit es dir gut geht.|"+
"Frohe Stunden wünsche ich dir.|Freude teilen ist das schönste Fest.|Für dich leuchtet heute jeder Stern.|Friede und Wärme sollen bei dir einziehen.|"+
"Gemeinsam ist Weihnachten am schönsten.|Glück wünsche ich dir, so viel du tragen kannst.|Gute Gedanken gehen heute zu dir.|Ganz viel Liebe liegt für dich unterm Baum.|"+
"Herzlichen Dank, dass du da bist.|Heute strahlt alles ein bisschen mehr.|Hoffentlich wird dein Fest wunderschön.|Heiligabend ist besser mit dir.|"+
"Ich wünsche dir Ruhe und Freude.|In meinem Herzen brennt eine Kerze für dich.|Immer wenn es schneit, denke ich an dich.|Im Kerzenschein sieht alles weicher aus.|"+
"Jede Kerze brennt ein bisschen für dich.|Jubel, Lachen, Plätzchenduft – so soll es sein.|Jahr für Jahr bist du mein Lichtblick.|Jetzt ist Zeit für das, was zählt.|"+
"Kerzenschein, Kekse und du dabei.|Komm gut durch die Feiertage.|Kuschelzeit, Kakao, Kerzenlicht – genieß es.|Kleine Wunder passieren gerade zu Weihnachten.|"+
"Liebe ist das schönste Geschenk.|Lass dich heute einfach verwöhnen.|Lichterglanz und Lachen für dich.|Leise rieselt der Schnee, und mir wird warm ums Herz.|"+
"Mit dir wird jeder Advent schöner.|Mögen deine Wünsche in Erfüllung gehen.|Mein Wunsch für dich: ein ganz warmes Fest.|Man kann Liebe nicht einpacken, aber verschenken.|"+
"Nichts ist schöner als Zeit mit dir.|Nimm dir Zeit zum Staunen.|Nur das Beste für dich zum Fest.|Nähe ist das Beste, was man schenken kann.|"+
"O wie schön, wenn alle zusammen sind.|Offene Arme warten auf dich.|Ohne dich wäre Weihnachten halb so schön.|Oh, was für ein warmer Abend mit dir.|"+
"Plätzchen backen wir wieder zusammen.|Pure Freude wünsche ich dir.|Pass gut auf dich auf und genieß das Fest.|Prächtig soll dein Weihnachtsfest werden.|"+
"Quirlige Festtage voller Lachen wünsche ich dir.|Quelle meiner Freude bist du.|Quer durch alle Jahre warst du dabei.|Quietschvergnügt soll dein Fest werden.|"+
"Ruhe, Wärme, Liebe – alles für dich.|Reich beschenkt bin ich mit dir.|Rings um dich soll es leuchten.|Rundum glücklich – das wünsche ich dir.|"+
"Schön, dass es dich gibt.|Sterne leuchten, und einer davon bist du.|So viel Wärme, wie du schenkst, hat kein Ofen.|Schenk dir selbst heute auch etwas Ruhe.|"+
"Tausend Dank für dein Dasein.|Tannenduft und deine Nähe – perfekt.|Trag das Licht des Festes ins neue Jahr.|Total schön, dich im Leben zu haben.|"+
"Unterm Baum liegt heute viel Liebe für dich.|Und wenn der Schnee fällt, bin ich bei dir.|Unser schönstes Fest – mit dir.|Umarmungen für dich, so viele du willst.|"+
"Viel Liebe liegt heute in der Luft.|Vorfreude auf Zeit mit dir ist das Schönste.|Von Herzen alles Gute zum Fest.|Voller Dankbarkeit denke ich an dich.|"+
"Wärme und Licht wünsche ich dir.|Wie schön, dass wir zusammen feiern.|Wunder geschehen, wenn man Liebe teilt.|Weihnachten ist mit dir erst ganz.|"+
"Xmas ist schöner mit dir.|X-mal Danke für ein tolles Jahr.|Xylophon-Glöckchen klingen für dich.|X Kerzen reichen nicht, um zu zeigen, wie gern ich dich habe.|"+
"Yeah, mit dir wird Weihnachten richtig gut.|Yule-Feuer, Kerzenschein, Wärme – für dich.|Yippie, endlich Zeit für dich!|Yoga unterm Baum? Nein, nur Umarmen.|"+
"Zeit mit dir ist mein schönstes Geschenk.|Zimtduft und Zusammensein – mehr brauche ich nicht.|Zauberhafte Tage wünsche ich dir.|Zusammen ist Weihnachten am schönsten."),
l: sp("Alle Jahre wieder: zu viele Plätzchen.|Achtung, Lichterkette – wieder verknotet!|Auch dieses Jahr passt der Baum nicht ins Wohnzimmer.|Aus dem Ofen kommt der Stollen, aus dem Leim die Hose.|"+
"Beim dritten Glühwein klingt jeder wie ein Chor.|Bescherung? Erst wenn Oma aufhört zu filmen.|Bratapfel heiß, Zunge verbrannt – Klassiker.|Baumschmuck suchen dauert länger als Baum schmücken.|"+
"Chaos unterm Baum: Papier fliegt, Katzen jubeln.|Christbaum steht schief – Absicht, Kunst!|Cousin Klaus erzählt wieder dieselbe Geschichte.|Chefwichtel gesucht: Bewerbungen bitte mit Keksen.|"+
"Dieses Jahr bin ich wirklich brav. Fast.|Der Stollen ist nicht zum Anschauen da.|Die Lichterkette funktioniert – bis ich sie anschließe.|Du bekommst Socken. Und freust dich. Pflicht!|"+
"Eigentlich wollte ich abnehmen. Eigentlich.|Es riecht nach Zimt, Chaos und Papiermüll.|Ein Keks geht noch. Und noch einer.|Erst Bescherung, dann Streit ums Brettspiel.|"+
"Fünf Kekse vor dem Essen sind eine Vorspeise.|Frohe Weihnachten – und viel Erfolg beim Geschenkepapier!|Feuerzangenbowle schmeckt gut und erklärt alles.|Fröhlich knistert der Ofen, knarrt der Rücken.|"+
"Glühwein macht aus Fremden Freunde.|Geschenke einpacken: Olympia für Fingerfertige.|Gans oder Raclette? Familienrat tagt.|Gute Vorsätze? Erst nach dem Stollen.|"+
"Hilfe, wo ist das Klebeband schon wieder?|Ho ho ho – der Rücken sagt: lieber nicht.|Heiligabend, 17 Uhr: noch nichts eingepackt.|Hauptgang wie immer: Würstchen mit Kartoffelsalat.|"+
"Ich schwöre, die Plätzchen waren gestern noch da.|In jeder Familie mogelt einer beim Wichteln.|Immer diese Lichterkette – ein Knoten für alle Fälle.|Irgendwo liegt noch ein Geschenk. Irgendwo.|"+
"Jedes Jahr schwöre ich: früher einkaufen.|Jingle Bells zum zwölften Mal – ich gebe auf.|Jetzt erst mal Glühwein, dann sehen wir weiter.|Jemand muss die Lieder summen – meistens ich.|"+
"Kekse zählen nicht, wenn man im Stehen isst.|Kerzen aus, Chaos an.|Kein Weihnachtsmarkt ohne Currywurst.|Kaum steht der Baum, sitzt die Katze oben.|"+
"Lametta ist wie Glitzer: überall, für immer.|Lebkuchen hält ewig – so wie die Gäste.|Lichterketten kennen nur zwei Zustände: aus und verknotet.|Last-Minute-Geschenke sind die ehrlichsten.|"+
"Mama weiß schon, was in deinem Päckchen ist.|Mein Plan: Plätzchen essen, Plätzchen essen, Plätzchen essen.|Mistelzweig: Ausreden gelten nicht.|Morgen fange ich mit der Diät an. Im Januar.|"+
"Nur noch ein Keks. Dann gleich noch einer.|Nikolaus, ich war brav! Fast immer!|Noch drei Tage, und ich habe nichts besorgt.|Niemand zerreißt Papier so gut wie Kinder.|"+
"Opa schläft schon vor der Bescherung.|Ohne Stollen kein Fest – ohne Hose bald auch.|Oh Tannenbaum, du verlierst aber viele Nadeln.|Omas Kekse sind Gesetz.|"+
"Plätzchen backen: halb Teig, halb Naschen.|Papier, Papier, Papier – und irgendwo ein Geschenk.|Pünktlich zu Weihnachten sind alle Läden leer.|Prost! Der Glühwein darf nicht kalt werden.|"+
"Quengelnde Kinder, quasselnde Tanten – Weihnachten eben.|Quasi alles schiefgegangen – trotzdem schön.|Quietsch, schon wieder ein Spielzeug mit Ton!|Quark im Stollen? Ja, genau so!|"+
"Rentier Rudi hat Feierabend gemacht.|Raclette-Pfännchen, Käse überall, Spaß dabei.|Rotkohl riecht man bis ins Treppenhaus.|Rudolph leuchtet – mein Handy-Akku nicht.|"+
"Sockengeschenk Nummer fünf – danke, Tante!|Schnee gab es keinen, dafür Regen. Klassisch.|Stollen schneiden: ein Sport für Mutige.|Stille Nacht? Nicht bei uns!|"+
"Tanne schief, Laune gut.|Tante Gerda fragt nach den Plänen fürs Leben.|Tannennadeln finde ich noch im Juli.|Tee, Tee, Tee – der Glühwein ist alle.|"+
"Unterm Baum liegen viel zu viele Päckchen.|Und plötzlich ist alles ausverkauft.|Um Mitternacht isst keiner mehr Salat.|Unser Baum hat eine eigene Meinung – schief.|"+
"Vorfreude ist die schönste Freude – bis zum Aufräumen.|Verpackt wie ein Profi – dank vier Meter Klebeband.|Viel zu viele Plätzchen, viel zu wenig Hose.|Vom Glühwein ein bisschen übermütig.|"+
"Wieder ein Jahr, wieder zu viel gebacken.|Wo ist die Schere? Immer weg, wenn man sie braucht.|Wichteln: Du bekommst, was du nie wolltest.|Weihnachtsstress? Nicht mit Glühwein.|"+
"X Plätzchen gegessen – wer zählt schon mit?|Xmas heißt: Kühlschrank voll, Hose zu eng.|X-mal über die Lichterkette gestolpert.|Xylophon? Wer hat dem Kind das geschenkt?|"+
"Yoga? Erst nach den Feiertagen.|Yeti-Gefühl: draußen kalt, innen Glühwein.|Yippie, schon wieder Fondue!|Yogi-Tee statt Glühwein? Lieber nicht.|"+
"Zimtsterne sind schneller weg als gebacken.|Zehn Minuten Weihnachtsruhe, dann kommen die Kinder.|Zum Glück schmeckt Stollen auch altbacken.|Zwei Tage Völlerei, danach Salat. Vielleicht."),
b: sp("Auf leisen Sohlen kommt das Licht.|Alles wird still, wenn der Schnee fällt.|Am Abend leuchtet jedes Fenster ein wenig wärmer.|Atme tief, der Winter schenkt dir Ruhe.|"+
"Behutsam fällt der erste Schnee.|Bald ist die Nacht voller Sterne.|Beim Kerzenlicht wird das Herz ganz weit.|Besinnlich wird, was wir langsam tun.|"+
"Chorgesang weht durch die kalte Luft.|Christnacht – die Welt hält kurz den Atem an.|Choräle klingen leise durch die Straßen.|Candlelight und Stille: mehr braucht der Abend nicht.|"+
"Draußen schneit es still, drinnen brennt ein Licht.|Dunkel ist die Nacht, doch voller kleiner Lichter.|Der Duft von Tanne und Zimt erzählt von Kindheit.|Dankbar blicke ich auf dieses Jahr zurück.|"+
"Ein Stern steht still über dem Dach.|Eine Kerze genügt, um den Raum zu erhellen.|Es wird ruhig, und das ist gut so.|Engel flüstern leise durch die Nacht.|"+
"Frieden wohnt in einer stillen Stube.|Fern vom Lärm liegt das Fest im Kerzenlicht.|Flocken tanzen leise vor dem Fenster.|Fröhlich und still zugleich ist die Heilige Nacht.|"+
"Glocken läuten den Abend ein.|Gemeinsam schweigen kann ein Geschenk sein.|Golden glimmen die Kerzen am Fenster.|Gute Nacht, du stiller, heller Abend.|"+
"Heilig ist die Nacht, wenn Frieden einzieht.|Hell leuchtet der Stern über dem Stall.|Herzen werden weich im Kerzenschein.|Himmelslichter funkeln über schneebedeckten Dächern.|"+
"In der Stille hört man das Herz.|Im Kerzenlicht wird alles weich.|Immer wieder staune ich über dieses Licht.|Innehalten ist das schönste Geschenk.|"+
"Jede Kerze erzählt von Hoffnung.|Jahr um Jahr kehrt das Licht zurück.|Jetzt ist die Zeit der leisen Töne.|Jubel liegt in der Luft, doch leise.|"+
"Kerzen flackern, der Abend atmet auf.|Kein Laut stört die Heilige Nacht.|Kälte draußen, Wärme im Herzen.|Kleine Lichter machen die Nacht hell.|"+
"Leise rieselt der Schnee.|Licht in der Dunkelheit – das ist Weihnachten.|Langsam senkt sich die Dämmerung herab.|Liebe leuchtet leiser als Lametta, aber länger.|"+
"Mitternacht – die Glocken singen vom Frieden.|Mild ist das Licht der Kerzen.|Mondlicht liegt auf dem verschneiten Feld.|Manchmal sagt die Stille mehr als jedes Wort.|"+
"Nacht der Nächte – still und voller Hoffnung.|Nur das Knistern der Kerzen ist zu hören.|Nah beieinander sitzen und schweigen.|Nebel steigt auf, und die Sterne kommen heraus.|"+
"O Nacht, du stille, heilige Nacht.|Oben am Himmel wacht ein einsamer Stern.|Ofenwärme und Kerzenlicht: ein Zuhause.|Ohne Eile erwartet man das Wunder.|"+
"Plötzlich wird alles ganz still.|Perlen aus Licht – die Kerzen am Baum.|Pause vom Lärm, Platz für das Wesentliche.|Papierstern am Fenster, Hoffnung im Herzen.|"+
"Quelle der Ruhe ist ein stiller Abend.|Quer durch die Nacht zieht ein Stern.|Quirliges Jahr, nun kehrt Stille ein.|Quartier für das Licht: ein offenes Herz.|"+
"Ruhe senkt sich über das Land.|Reif glitzert auf den Zweigen.|Rauch steigt auf, und der Winter schweigt.|Rings um uns wird es ganz leise.|"+
"Stille Nacht, heilige Nacht.|Sterne wachen über den schlafenden Dörfern.|Sanft fällt der Schnee auf die Welt.|Stunden voller Ruhe sind ein Schatz.|"+
"Tief verschneit liegt die Welt im Mondlicht.|Tannenzweige duften nach Wald und Frieden.|Trost liegt im Schein einer Kerze.|Tausend Sterne wachen über uns.|"+
"Unter dem Stern sind wir alle gleich.|Und die Stille wird zu einem Lied.|Uralt ist das Licht, das uns heute wärmt.|Unser Herz kehrt heute heim.|"+
"Verschneit liegt der Weg zum Fest.|Voller Frieden ist dieser Abend.|Vor dem Fenster tanzt der Schnee.|Vertraute Lieder klingen durch die Stube.|"+
"Winterstille legt sich auf das Land.|Wärme wohnt in einem kleinen Licht.|Wo Liebe ist, ist Weihnachten.|Wunder wachsen leise.|"+
"Xmas heißt: ein Moment der Ruhe.|X-beliebige Tage werden heute heilig.|Xylophonklänge schweben leise durchs Haus.|X Sterne am Himmel, und jeder wacht.|"+
"Yule heißt Wintersonnenwende – das Licht kehrt zurück.|Yuletide – Zeit der langen Nächte und kleinen Lichter.|Yetis schlafen, und die Berge schweigen.|Yoga der Seele: einfach still sein.|"+
"Zeit, die man verschenkt, ist die schönste.|Zweige duften, Kerzen brennen, alles ruht.|Zwischen den Jahren wird die Welt ganz still.|Zauber liegt über dem verschneiten Land.")
},
fr: {
h: sp("À toi, tout mon amour pour ces fêtes.|Aujourd'hui, mes pensées sont toutes pour toi.|Aimer, c'est le plus beau des cadeaux.|Avec toi, chaque Noël est plus doux.|"+
"Bonne fête, de tout mon cœur !|Bientôt, nous serons tous réunis.|Beaucoup d'amour t'attend sous le sapin.|Brille comme l'étoile que tu es.|"+
"Chaque bougie brille un peu pour toi.|C'est avec toi que Noël a du goût.|Chez toi, c'est toujours chaleureux.|Cher cœur, que cette fête soit magnifique.|"+
"Douceur, lumière et tendresse pour toi.|De tout cœur, merci pour cette année.|Dans mon cœur, une bougie brûle pour toi.|Doux Noël à toi et à tous ceux que tu aimes.|"+
"Entre nous, tu es mon plus beau cadeau.|Enfin le temps de se retrouver.|Et surtout, prends soin de toi.|Ensemble, tout est plus beau.|"+
"Fais-toi plaisir, c'est Noël !|Faire plaisir, c'est ce que je préfère.|Fête douce, fête heureuse, fête pour toi.|Fidèlement, chaque année, je pense à toi.|"+
"Gros câlin pour toi ce soir.|Grâce à toi, la fête est plus belle.|Gardons cette joie bien au chaud.|Gourmandise et rires, voilà ce que je te souhaite.|"+
"Heureux, c'est ce que je te souhaite.|Hiver froid, cœur chaud, grâce à toi.|Heureusement que tu existes.|Hâte de te revoir sous le sapin.|"+
"Il y a une étoile pour toi ce soir.|Ici, tout brille un peu plus quand tu es là.|Il fait bon se retrouver avec toi.|Illumine cette fête comme tu illumines ma vie.|"+
"Joie et paix pour toi cette année.|J'espère que ta fête sera magique.|Je pense à toi en allumant les bougies.|Je te souhaite un Noël tout doux.|"+
"Kyrielle de vœux sincères pour toi.|Kouglof, bougies et toi : parfait.|Kermesse, lumières et rires : bonne fête !|Kilos de tendresse pour toi !|"+
"L'amour est le plus beau des cadeaux.|La magie de Noël brille pour toi.|Lumières, rires et douceur pour toi.|Les étoiles ce soir brillent pour toi.|"+
"Merci d'être dans ma vie.|Mille baisers sous le gui.|Mes vœux les plus tendres sont pour toi.|Mon souhait : un Noël rempli de chaleur.|"+
"Noël est plus beau avec toi.|Nous serons ensemble, c'est l'essentiel.|Nul cadeau ne vaut ta présence.|Nuit étoilée, cœur apaisé.|"+
"On se retrouve autour de la table : quel bonheur !|Oui, Noël est plus beau avec toi.|Offre-toi un moment rien que pour toi.|Où que tu sois, je pense à toi.|"+
"Pour toi, toutes les étoiles du ciel.|Prends le temps de profiter.|Paix, joie et tendresse pour toi.|Pense à te faire plaisir !|"+
"Que la joie t'accompagne toute l'année.|Quel bonheur de te compter parmi les miens.|Que ce Noël soit aussi beau que toi.|Quelques bougies, une table, et toi : parfait.|"+
"Rires, chaleur et tendresse pour toi.|Rien ne vaut un câlin de toi.|Réchauffe ton cœur auprès du feu.|Reste comme tu es, c'est un cadeau.|"+
"Sous le sapin, il y a de l'amour pour toi.|Savoure chaque instant de la fête.|Seul le bonheur a sa place ce soir.|Simplement merci d'être toi.|"+
"Tendresse et lumière pour toi.|Tu es le plus beau cadeau de cette année.|Toute ma tendresse t'accompagne.|Tu fais briller les fêtes.|"+
"Un câlin pour toi, aussi grand que tu veux.|Une bougie brûle pour toi ce soir.|Un Noël tout doux, voilà mon vœu.|Unis, nous rendons la fête plus belle.|"+
"Vive Noël et vive toi !|Viens près de moi, il fait bon.|Vœux de bonheur pour toi et les tiens.|Voilà mon vœu : un Noël lumineux.|"+
"Week-end de fête, de rires et de câlins.|Winter wonderland : tout brille pour toi.|Wagon de bonheur pour toi !|Wouah, quelle belle année avec toi !|"+
"Xmas avec toi, c'est mieux.|Xylophone de Noël, mélodie pour toi.|Xmas en famille : le meilleur moment.|X fois merci pour cette belle année.|"+
"Yeux qui brillent : c'est Noël !|Y a-t-il plus beau que Noël avec toi ?|Yule, lumière et douceur pour toi.|Y penser me réchauffe le cœur.|"+
"Zéro souci, juste de la joie.|Zeste d'orange et tendresse pour toi.|Zone de bonheur : là où tu es.|Zénitude et douceur pour ces fêtes."),
l: sp("Attention, les guirlandes sont encore emmêlées !|Aujourd'hui, les calories ne comptent pas.|À table ! Et la ceinture se desserre.|Au secours, il reste dix cadeaux à emballer !|"+
"Bûche de Noël : le dessert qui ne laisse rien.|Bientôt, plus de place dans le frigo.|Boire un vin chaud n'est pas un crime.|Bonne année… ah non, joyeux Noël d'abord.|"+
"Chaque année, le sapin penche un peu plus.|Cinq papillotes avant le repas : une entrée.|C'est Noël : la balance ferme les yeux.|Cousin Gérard raconte la même histoire.|"+
"Dinde ou chapon ? Le conseil de famille tranche.|Dix-huit heures, rien d'emballé.|Dans le salon, du papier cadeau partout.|Demain, je commence le régime. Promis.|"+
"Encore un petit morceau de bûche !|Eh oui, la guirlande est encore en panne.|Emballer, c'est un sport olympique.|En janvier, je ferai des salades.|"+
"Foie gras, huîtres et ceinture desserrée.|Fini le régime : c'est le réveillon !|Faut-il vraiment ouvrir les cadeaux ? Oui !|Fondue ou raclette ? Les deux !|"+
"Gare aux épines du sapin sous le pied !|Guirlande : un nœud, deux nœuds, trois nœuds.|Gourmand, moi ? Seulement à Noël.|Goûter la pâte, c'est déjà du travail.|"+
"Hop, un biscuit de plus !|Ho ho ho… mon dos dit non.|Huîtres, foie gras, bûche : mon ventre pleure.|Hier, j'ai juré de faire attention. Hier.|"+
"Il manque toujours un cadeau.|Impossible de retrouver le scotch !|Il reste de la dinde jusqu'en février.|Incroyable, la guirlande clignote… enfin.|"+
"Jamais sans mon bonnet de Père Noël.|J'ai mangé trois parts de bûche : une erreur.|Je jure que je n'ai pas touché au sapin.|Jingle Bells pour la douzième fois…|"+
"Kilos en trop ? Pas avant janvier.|Kouglof : il disparaît avant d'être coupé.|Karaoké de Noël : tout le monde chante faux, mais fort.|Kiwi ? Non, bûche.|"+
"La guirlande marche dès que je la débranche.|Les chaussettes, encore. Merci, tata.|Les biscuits disparaissent par magie.|Le sapin perd ses aiguilles jusqu'en juillet.|"+
"Maman sait déjà ce qu'il y a dans le paquet.|Mon plan : manger, manger, manger.|Mamie en fait toujours trop. Tant mieux.|Mince, j'ai oublié le cadeau de tonton !|"+
"Noël sans bûche ? Impossible !|Non, je n'ai pas mangé le dernier biscuit.|Nuit de Noël : tout le monde dort sauf le chat.|Nul n'échappe au pull moche de Noël.|"+
"Oh, un pull de Noël… moche mais chaud !|On a dit : pas de cadeaux. On s'est trompés.|Oncle Roger dort avant les cadeaux.|Ouvrir les cadeaux : un sport de groupe.|"+
"Papier cadeau partout, cadeau nulle part.|Papillotes : une pour toi, dix pour moi.|Pas un seul magasin ouvert à 18 heures !|Papa a monté le sapin. Il est tordu.|"+
"Quelqu'un a vu les ciseaux ? Quelqu'un ?|Quatre biscuits plus tard, je me sens léger.|Quand le sapin tombe, le chat s'en va.|Quel pull ! Merci, mamie, vraiment.|"+
"Raclette : le fromage, partout sauf dans l'assiette.|Rudolphe brille, mon téléphone, non.|Résolution : moins de biscuits. Demain.|Rien ne bat une bûche volée à minuit.|"+
"Sapin tordu, ambiance parfaite.|Surprise : encore des chaussettes !|Sous le sapin : des paquets et un chat.|Sérieusement, qui a mangé le chocolat ?|"+
"Tante Odette pose les mêmes questions.|Tout le monde veut la dernière papillote.|Trois papillotes, deux biscuits, zéro regret.|Tonton chante, les verres tremblent.|"+
"Un biscuit ? Non, trois, merci.|Une guirlande en panne, c'est le charme de Noël.|Un pull moche et un bonnet : la tenue officielle.|Un dernier verre ? Le dernier d'une longue série.|"+
"Vin chaud : on arrête quand ? Jamais.|Voilà la dinde, où est le four ?|Vive les fêtes et la ceinture élastique !|Vite, cachez les cadeaux !|"+
"Week-end de Noël : le canapé gagne.|Wouah, combien de biscuits ?|Wagon de papillotes pour tout le monde.|Waouh, le sapin tient encore debout !|"+
"X biscuits, et je n'ai pas compté.|Xmas : le frigo est plein, le pantalon trop petit.|Xylophone pour un enfant de trois ans : bonne idée ?|X fois, j'ai trébuché sur la guirlande.|"+
"Yeux fermés, je vote pour la bûche.|Y a-t-il encore des papillotes ?|Yoga ? Après les fêtes, peut-être.|Yeti dehors, vin chaud dedans.|"+
"Zéro régime pendant les fêtes.|Zut, la guirlande est encore morte !|Zapper la vaisselle, c'est possible ?|Zen ? Pas avec dix invités !"),
b: sp("Au loin, une cloche sonne doucement.|Au coin du feu, le temps s'arrête.|Aux fenêtres, des bougies veillent.|À minuit, le monde retient son souffle.|"+
"Blanche est la nuit, douce est la neige.|Bougies et silence : l'essentiel.|Bientôt minuit : la nuit des étoiles.|Beauté tranquille d'un soir d'hiver.|"+
"Chaque flocon tombe sans bruit.|Cloches au loin, cœur apaisé.|Calme est la nuit sous la neige.|Chante doucement, la nuit est étoilée.|"+
"Doucement, la neige recouvre le monde.|Dans le silence, on entend son cœur.|Dehors, il neige ; dedans, une bougie brûle.|Douce nuit, sainte nuit.|"+
"Étoile sur le toit, paix dans la maison.|En silence, la nuit se pose sur la terre.|Entre les flammes, on rêve.|Écoute : même le vent chante bas.|"+
"Flocons légers sur les toits endormis.|Feu de cheminée, doux murmure.|Fenêtre éclairée, cœur réchauffé.|Faisons une pause : la nuit est belle.|"+
"Givre sur les vitres, lumière dans les yeux.|Grâce à la bougie, la nuit est douce.|Garde ce silence, il est précieux.|Gloire à la paix, ce soir et toujours.|"+
"Hiver calme, nuit profonde.|Hors du bruit, un instant de paix.|Heureux qui sait se taire sous les étoiles.|Hymne tout bas dans la nuit blanche.|"+
"Il neige sans bruit sur les toits.|Immobile, la nuit étoilée veille.|Instants doux, mains jointes, cœur ouvert.|Intime est la lumière des bougies.|"+
"Jamais la nuit n'est si douce qu'à Noël.|Joie tranquille d'un soir de neige.|Jour après jour, la lumière revient.|J'écoute le silence : il chante.|"+
"Kyrie murmuré dans la nuit.|Kilomètres de neige, silence infini.|Kermesse éteinte, la nuit est tendre.|Kaléidoscope de bougies à la fenêtre.|"+
"La nuit est calme, la neige est douce.|Lumière tremblante d'une bougie.|Loin du bruit, la paix s'installe.|Les cloches sonnent minuit.|"+
"Minuit : la paix descend sur la terre.|Murmure de la neige sur les toits.|Mille étoiles veillent sur nous.|Merveille silencieuse que cette nuit.|"+
"Nuit de paix, nuit de lumière.|Neige légère sur les toits endormis.|Noël est un murmure.|Nos cœurs se réchauffent à la lueur des bougies.|"+
"Ô nuit douce, ô nuit sainte.|Oublions le bruit, il reste la lumière.|On s'assoit, on écoute, on respire.|Odeur de sapin, souvenir d'enfance.|"+
"Paix sur la terre, lumière dans les cœurs.|Petite flamme, grande douceur.|Pas un bruit : la neige tombe.|Pause tranquille au cœur de l'hiver.|"+
"Quiétude d'un soir d'hiver.|Quelques bougies suffisent à éclairer la nuit.|Quand la neige tombe, tout s'apaise.|Quelque part, une cloche répond au vent.|"+
"Rien ne bouge, sauf la flamme.|Rêve doux sous un ciel d'étoiles.|Respire : la nuit est paisible.|Retrouvons le silence des soirs d'hiver.|"+
"Sainte nuit, silence et lumière.|Sous la neige, la terre dort.|Souffle léger sur la flamme.|Sapin vert, bougies d'or, cœur en paix.|"+
"Tout se tait quand la neige tombe.|Tendre nuit, tendre lumière.|Toutes les étoiles veillent ce soir.|Tranquille est la nuit de Noël.|"+
"Une bougie suffit pour éclairer la nuit.|Un souffle de paix passe sur la ville.|Une étoile guide les cœurs.|Un silence doux comme la neige.|"+
"Veillée tranquille près de la cheminée.|Voici la nuit, voici la paix.|Vent doux, flocons lents, âme calme.|Voyage immobile au pays du silence.|"+
"Wagons endormis sous la lune d'hiver.|Week-end de neige, de calme et de bougies.|Winter wonderland : la nuit brille doucement.|Whiteout de flocons, silence total.|"+
"Xylophone lointain, musique des étoiles.|X cloches sonnent et le monde s'arrête.|Xmas, c'est aussi savoir s'arrêter.|X bougies, une seule lumière.|"+
"Yeux fermés, on écoute la neige.|Yule : la nuit la plus longue donne naissance à la lumière.|Y penser, doucement, au coin du feu.|Yeux levés, on cherche l'étoile.|"+
"Zéphyr léger sur la neige.|Zénith des étoiles dans la nuit.|Zone de calme dans le tumulte du monde.|Zeste de lumière au cœur de l'hiver.")
}
};
// nach Stil und Buchstabe gruppieren
function base(c){ return c.toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "S"); }
["de", "fr"].forEach(function(lg){ ["h", "l", "b"].forEach(function(st){
  var g = {}; XD.PO[lg][st].forEach(function(s){ var k = base(s.charAt(0)); (g[k] = g[k] || []).push(s); }); XD.PO[lg][st] = g;
}); });
})();
