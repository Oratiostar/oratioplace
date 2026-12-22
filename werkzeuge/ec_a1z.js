// Englischkurs A1 – Lernziele („Das kannst du danach“) und Satzbau-Übungen für alle A1-Lektionen, mehr Farben-Übungen
(function(){
var D = DE, g = WZ.lang;
function t(en, de, fr){ return g === "en" ? en : g === "fr" ? fr : de; }
function pr(en, de, fr){ var v = t(en, de, fr); return [v, v]; }
var xg = function(title, items){ var v = t(title[0], title[1], title[2]); return D.xg(v, v, items); };
var ord = D.ord, lz = function(items){ return D.lz(items.map(function(r){ return pr(r[0], r[1], r[2]); })); };
function sx(sentence){ return ord(sentence.split(" "), sentence); }
var XT = ["Put the words in order", "Sätze bauen", "Construire des phrases"];
function E(id, goals, sents){ D.extend(id, { b: [lz(goals)], x: [xg(XT, sents.map(sx))] }); }
E("a1-pronunciation",
 [["say the 26 letters of the alphabet and spell your name", "die 26 Buchstaben sagen und deinen Namen buchstabieren", "dire les 26 lettres de l'alphabet et épeler ton nom"], ["say the sound “th” in words like think and this", "den Laut „th“ in Wörtern wie think und this sprechen", "prononcer le son « th » dans des mots comme think et this"], ["put the stress on the right syllable", "die Betonung auf die richtige Silbe legen", "placer l'accent tonique sur la bonne syllabe"]],
 ["How do you spell your name?", "My name is Isla.", "What is your surname?"]);
E("a1-introductions",
 [["use I am, you are, he is and she is correctly", "I am, you are, he is und she is richtig benutzen", "utiliser correctement I am, you are, he is et she is"], ["say your name, age, job and where you are from", "deinen Namen, dein Alter, deinen Beruf und deine Herkunft sagen", "dire ton nom, ton âge, ton métier et d'où tu viens"], ["ask and answer simple questions with “to be”", "einfache Fragen mit „to be“ stellen und beantworten", "poser et répondre à des questions simples avec « to be »"]],
 ["My name is Oratio.", "I'm an electronics technician.", "Nice to meet you!"]);
E("a1-numbers",
 [["count from 0 to 100", "von 0 bis 100 zählen", "compter de 0 à 100"], ["tell the time in English", "die Uhrzeit auf Englisch sagen", "dire l'heure en anglais"], ["say the days, the months and the date", "Wochentage, Monate und das Datum sagen", "dire les jours, les mois et la date"]],
 ["It's ten to ten.", "It's half past nine.", "It's ten past nine."]);
E("a1-articles",
 [["choose between a and an", "zwischen a und an wählen", "choisir entre a et an"], ["form the plural of regular nouns", "den Plural regelmäßiger Nomen bilden", "former le pluriel des noms réguliers"], ["use this, that, these and those", "this, that, these und those benutzen", "utiliser this, that, these et those"]],
 ["Isla has an aunt.", "It is a postcard.", "The postcard is old."]);
E("a1-routines",
 [["talk about your daily routine in the present simple", "im Present Simple über deinen Alltag sprechen", "parler de ta routine quotidienne au present simple"], ["add -s for he, she and it", "bei he, she und it das -s anfügen", "ajouter le -s à he, she et it"], ["make negatives and questions with do and does", "Verneinung und Fragen mit do und does bilden", "former négations et questions avec do et does"]],
 ["She doesn't work here.", "I open at nine.", "Do you open at nine?"]);
E("a1-cafe",
 [["order politely with I’d like", "höflich mit I’d like bestellen", "commander poliment avec I’d like"], ["tell countable from uncountable nouns", "zählbare und nicht zählbare Nomen unterscheiden", "distinguer les noms dénombrables et indénombrables"], ["use some and any correctly", "some und any richtig benutzen", "utiliser correctement some et any"]],
 ["Do you have any sugar?", "Can I pay by card?", "How much is that?"]);
E("a1-there-is",
 [["say what there is in a room with there is and there are", "mit there is und there are sagen, was in einem Raum ist", "dire ce qu'il y a dans une pièce avec there is et there are"], ["say where something is: in, on, under, next to, between, behind", "sagen, wo etwas ist: in, on, under, next to, between, behind", "dire où se trouve quelque chose : in, on, under, next to, between, behind"], ["ask Where is …? and answer", "Where is …? fragen und antworten", "demander Where is …? et répondre"]],
 ["Is there a lamp?", "Are there any chairs?", "There aren't any chairs."]);
E("a1-directions",
 [["ask the way politely", "höflich nach dem Weg fragen", "demander son chemin poliment"], ["understand left, right and straight on", "left, right und straight on verstehen", "comprendre left, right et straight on"], ["give simple directions with the imperative", "mit dem Imperativ einfache Wegbeschreibungen geben", "donner des indications simples à l'impératif"]],
 ["It's on the corner.", "Turn left at the bank.", "The station is opposite the post office."]);
E("a1-describing",
 [["describe people and their family", "Menschen und ihre Familie beschreiben", "décrire des personnes et leur famille"], ["use have got to talk about what you have", "mit have got sagen, was du hast", "utiliser have got pour dire ce que tu as"], ["say what you can do with can", "mit can sagen, was du kannst", "dire ce que tu sais faire avec can"]],
 ["Have you got a sister?", "She hasn't got a brother.", "Has he got grey hair?"]);
E("a1-yesterday",
 [["use was and were to talk about the past", "was und were benutzen, um über die Vergangenheit zu sprechen", "utiliser was et were pour parler du passé"], ["form the past simple of regular verbs with -ed", "das Past Simple regelmäßiger Verben mit -ed bilden", "former le past simple des verbes réguliers avec -ed"], ["use time words like yesterday and last week", "Zeitwörter wie yesterday und last week benutzen", "utiliser des mots de temps comme yesterday et last week"]],
 ["She opened the door.", "We watched a film.", "Was he at home?"]);
E("a1-fruit-veg",
 [["name fruit and vegetables at the market", "Obst und Gemüse auf dem Markt benennen", "nommer fruits et légumes au marché"], ["use a, an or nothing with food words", "bei Lebensmitteln a, an oder nichts benutzen", "utiliser a, an ou rien avec les mots de nourriture"], ["ask for fruit and vegetables in a shop", "im Laden nach Obst und Gemüse fragen", "demander des fruits et des légumes dans un magasin"]],
 ["How much are the strawberries?", "I eat fruit for breakfast.", "Do you have any organic carrots?"]);
E("a1-food-drink",
 [["name common food and drink", "häufige Speisen und Getränke benennen", "nommer les aliments et les boissons courants"], ["say when to use a, some or nothing", "wissen, wann man a, some oder nichts sagt", "savoir quand dire a, some ou rien"], ["order a simple meal", "ein einfaches Essen bestellen", "commander un repas simple"]],
 ["We love chocolate cake.", "Would you like some water?", "She drinks a cup of tea."]);
E("a1-animals",
 [["name pets, farm animals and wild animals", "Haustiere, Nutztiere und Wildtiere benennen", "nommer animaux domestiques, de la ferme et sauvages"], ["form the plural of animal words", "den Plural von Tierwörtern bilden", "former le pluriel des noms d'animaux"], ["ask and answer Have you got a pet?", "Have you got a pet? fragen und beantworten", "demander et répondre à Have you got a pet ?"]],
 ["The elephants are very big.", "My dog loves the park.", "Have you got a pet?"]);
E("a1-home",
 [["name furniture and rooms at home", "Möbel und Räume zu Hause benennen", "nommer meubles et pièces de la maison"], ["say what is in each room with there is", "mit there is sagen, was in jedem Raum ist", "dire ce qu'il y a dans chaque pièce avec there is"], ["describe your home with my … is", "dein Zuhause mit my … is beschreiben", "décrire ta maison avec my … is"]],
 ["Where is my laptop?", "There are two chairs in the kitchen.", "My keys are on the table."]);
E("a1-jobs",
 [["name sixteen common jobs", "sechzehn häufige Berufe benennen", "nommer seize métiers courants"], ["say what you do: I am a teacher", "sagen, was du beruflich machst: I am a teacher", "dire ce que tu fais comme métier : I am a teacher"], ["remember the small word a before a job", "das kleine Wort a vor dem Beruf nicht vergessen", "ne pas oublier le petit mot a devant le métier"]],
 ["Are you a teacher?", "What do you do?", "My uncle is a baker."]);
E("a1-weather-nature",
 [["describe the weather with It’s …", "das Wetter mit It’s … beschreiben", "décrire le temps avec It’s …"], ["name trees, the sea and mountains", "Bäume, Meer und Berge benennen", "nommer arbres, mer et montagnes"], ["ask What’s the weather like?", "What’s the weather like? fragen", "demander What’s the weather like ?"]],
 ["There is snow on the mountain.", "What's the weather like in London?", "Do you like the sea?"]);
E("a1-transport-city",
 [["name vehicles and places in a city", "Fahrzeuge und Orte in der Stadt benennen", "nommer véhicules et lieux de la ville"], ["say how you travel: by bus, on foot", "sagen, wie du reist: by bus, on foot", "dire comment tu te déplaces : by bus, on foot"], ["ask where a place is in the city", "fragen, wo ein Ort in der Stadt ist", "demander où se trouve un lieu en ville"]],
 ["There is a hospital near the bridge.", "I go to work by Tube.", "Isla goes to the market on foot."]);
E("a1-colours",
 [["name the colours and the shapes", "Farben und Formen benennen", "nommer les couleurs et les formes"], ["put the colour before the noun: a red car", "die Farbe vor das Nomen stellen: a red car", "placer la couleur avant le nom : a red car"], ["describe an object by colour and shape", "einen Gegenstand nach Farbe und Form beschreiben", "décrire un objet par sa couleur et sa forme"]],
 ["She has two white cats.", "What colour is your car?", "The sky is blue."]);
E("a1-possessives",
 [["use my, your, his, her, our and their", "my, your, his, her, our und their benutzen", "utiliser my, your, his, her, our et their"], ["use the possessive ’s: Isla’s book", "das Possessiv-’s benutzen: Isla’s book", "utiliser le possessif ’s : Isla’s book"], ["use mine, yours and hers and ask Whose …?", "mine, yours und hers benutzen und Whose …? fragen", "utiliser mine, yours et hers et demander Whose …?"]],
 ["The cat licks its paw.", "Whose bag is this?", "This book is mine."]);
E("a1-can-must",
 [["say what you can and can’t do", "sagen, was du kannst und nicht kannst", "dire ce que tu peux et ne peux pas faire"], ["say what you must do and what is not allowed", "sagen, was du tun musst und was verboten ist", "dire ce que tu dois faire et ce qui est interdit"], ["ask politely with Can I …?", "höflich mit Can I …? fragen", "demander poliment avec Can I …?"]],
 ["I can find a map.", "Can I ask a question?", "Can you help me?"]);
E("a1-imperative",
 [["give orders and instructions with the imperative", "mit dem Imperativ Anweisungen geben", "donner des ordres et des instructions à l'impératif"], ["say what not to do with Don’t …", "mit Don’t … sagen, was man nicht tun soll", "dire ce qu'il ne faut pas faire avec Don’t …"], ["suggest something with Let’s … and follow a simple recipe", "mit Let’s … etwas vorschlagen und ein einfaches Rezept befolgen", "proposer quelque chose avec Let’s … et suivre une recette simple"]],
 ["Let’s have a cup of tea.", "Don’t open the door.", "Please give me the recipe."]);
E("a1-prepositions",
 [["use in, on, at, under, behind and between for place", "in, on, at, under, behind und between für den Ort benutzen", "utiliser in, on, at, under, behind et between pour le lieu"], ["use in, on and at for time", "in, on und at für die Zeit benutzen", "utiliser in, on et at pour le temps"], ["describe where an object is", "beschreiben, wo ein Gegenstand ist", "décrire où se trouve un objet"]],
 ["The key is under the book.", "Is the cat on the chair?", "The shop is next to the bank."]);
E("a1-questions",
 [["ask questions with who, what, where, when, why and how", "Fragen mit who, what, where, when, why und how stellen", "poser des questions avec who, what, where, when, why et how"], ["put the words of a question in the right order", "die Wörter einer Frage in die richtige Reihenfolge bringen", "mettre les mots d'une question dans le bon ordre"], ["use do and does in questions", "do und does in Fragen benutzen", "utiliser do et does dans les questions"]],
 ["Why did she leave?", "Where does she live?", "How old is she?"]);
E("a1-present-continuous",
 [["say what is happening now with am, is and are + -ing", "mit am, is und are + -ing sagen, was gerade passiert", "dire ce qui se passe maintenant avec am, is et are + -ing"], ["spell the -ing form correctly", "die -ing-Form richtig schreiben", "écrire correctement la forme en -ing"], ["make negatives and questions in the present continuous", "Verneinung und Fragen im Present Continuous bilden", "former négations et questions au present continuous"]],
 ["They are riding bicycles.", "What are you doing?", "We aren’t waiting any longer."]);
E("a1-family",
 [["name family members", "Familienmitglieder benennen", "nommer les membres de la famille"], ["talk about your brothers and sisters", "über deine Geschwister sprechen", "parler de tes frères et sœurs"], ["use the possessive ’s and irregular plurals", "das Possessiv-’s und unregelmäßige Plurale benutzen", "utiliser le possessif ’s et les pluriels irréguliers"]],
 ["She hasn't got any children.", "The people at the party are friendly.", "My sister's baby is six months old."]);
E("a1-days-months",
 [["say the days, the months and the seasons", "Wochentage, Monate und Jahreszeiten sagen", "dire les jours, les mois et les saisons"], ["choose on, in or at for time", "on, in oder at für die Zeit wählen", "choisir on, in ou at pour le temps"], ["say today’s date and use today, tomorrow and yesterday", "das heutige Datum sagen und today, tomorrow und yesterday benutzen", "dire la date d'aujourd'hui et utiliser today, tomorrow et yesterday"]],
 ["When is your birthday?", "See you on Friday evening!", "I work from Monday to Friday."]);
E("a1-body",
 [["name the parts of the body", "die Körperteile benennen", "nommer les parties du corps"], ["use irregular plurals like feet and teeth", "unregelmäßige Plurale wie feet und teeth benutzen", "utiliser des pluriels irréguliers comme feet et teeth"], ["say what hurts: My head hurts", "sagen, was wehtut: My head hurts", "dire ce qui fait mal : My head hurts"]],
 ["Stand on one foot.", "Raise your hand if you know the answer.", "Point to the door."]);
E("a1-clothes",
 [["name clothes and say what you wear", "Kleidung benennen und sagen, was du trägst", "nommer les vêtements et dire ce que tu portes"], ["use a pair of for things that are always plural", "a pair of für Dinge benutzen, die immer im Plural stehen", "utiliser a pair of pour les choses toujours au pluriel"], ["ask for a size and try something on in a shop", "im Laden nach der Größe fragen und etwas anprobieren", "demander une taille et essayer quelque chose dans un magasin"]],
 ["How much are these trousers?", "Have you got this in a larger size?", "Take off your wet boots at the door."]);
E("a1-phone",
 [["answer a call and ask for someone", "einen Anruf annehmen und nach jemandem fragen", "répondre à un appel et demander quelqu'un"], ["take a message and spell a name", "eine Nachricht notieren und einen Namen buchstabieren", "prendre un message et épeler un nom"], ["say a phone number and write a short text message", "eine Telefonnummer sagen und eine kurze SMS schreiben", "dire un numéro de téléphone et écrire un court SMS"]],
 ["I’m calling about the green book.", "Tell her I called.", "The line is bad."]);

D.extend("a1-colours", { x: [
  xg(["More colours", "Mehr Farben", "Plus de couleurs"], [
    D.gap("A lemon is ___ .", ["yellow"], pr("yellow.", "yellow.", "yellow.")),
    D.gap("Blood is ___ .", ["red"], pr("red.", "red.", "red.")),
    D.gap("The sea is ___ .", ["blue"], pr("blue.", "blue.", "blue.")),
    D.gap("A carrot is ___ .", ["orange"], pr("orange.", "orange.", "orange.")),
    D.gap("Chocolate is ___ .", ["brown"], pr("brown.", "brown.", "brown.")),
    D.gap("Coal is ___ .", ["white"], pr("white.", "white.", "white."))]),
  xg(["Colour words in sentences", "Farbwörter in Sätzen", "Mots de couleur dans des phrases"], [
    D.mc(pr("Which is correct?", "Was ist richtig?", "Qu'est-ce qui est correct ?"), ["two green books", "two greens books", "two books green", "two green book"], 0, pr("The colour stays the same and comes before the noun.", "Die Farbe bleibt gleich und steht vor dem Nomen.", "La couleur ne change pas et se place avant le nom.")),
    D.mc(pr("What colour is a zebra?", "Welche Farbe hat ein Zebra?", "De quelle couleur est un zèbre ?"), ["black and white", "red and green", "purple", "pink and yellow"], 0, pr("A zebra is black and white.", "Ein Zebra ist schwarz und weiß.", "Un zèbre est noir et blanc.")),
    D.mc(pr("How do you ask for a colour?", "Wie fragst du nach einer Farbe?", "Comment demandes-tu une couleur ?"), ["What colour is it?", "Which colour it is?", "How colour is it?", "What is colour?"], 0, pr("What colour is it?", "What colour is it?", "What colour is it?")),
    D.mc(pr("Which shape has four equal sides?", "Welche Form hat vier gleich lange Seiten?", "Quelle forme a quatre côtés égaux ?"), ["a square", "a circle", "a triangle", "a heart"], 0, pr("A square has four equal sides.", "A square hat vier gleich lange Seiten.", "A square a quatre côtés égaux.")),
    D.mc(pr("Which shape has three sides?", "Welche Form hat drei Seiten?", "Quelle forme a trois côtés ?"), ["a triangle", "a square", "a circle", "a star"], 0, pr("A triangle has three sides.", "A triangle hat drei Seiten.", "A triangle a trois côtés.")),
    D.mc(pr("Complete: She has ___ .", "Ergänze: She has ___ .", "Complète : She has ___ ."), ["a pink bag", "a bag pink", "a pinks bag", "pink a bag"], 0, pr("a pink bag – colour before the noun.", "a pink bag – die Farbe vor dem Nomen.", "a pink bag – la couleur avant le nom."))]),
  xg(["Colours and shapes: match", "Farben und Formen zuordnen", "Associer couleurs et formes"], [
    D.mat([["⭐", "a star"], ["⬛", "a black square"], ["🟥", "a red square"], ["🔵", "a blue circle"], ["💚", "a green heart"], ["🟨", "a yellow square"]])])
] });
})();
