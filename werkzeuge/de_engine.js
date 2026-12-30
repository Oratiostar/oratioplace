// Deutschkurs – Kern: Lektionen darstellen, Übungen prüfen, Fortschritt speichern, Suche, Vokabelkarten, Vorlesen.
// Inhalte stehen in de_a1.js … de_ref.js und rufen DE.add(...) auf. Erklärungen sind Paare [Deutsch, Französisch].
(function(){
"use strict";
var I = WZ.lang === "fr" || WZ.lang === "en" ? 1 : 0;
var DE = window.DE = { I: I, lessons: [] };
/* Immersion: die Kurssprache selbst ist gewählt – keine Sprache der Muttersprache (Glossen, Übersetzungsspalten, Klammern) anzeigen */
var IMM = WZ.lang === "de";
var GLH = /^(Französisch|Français|Französisch\b.*|Englisch|English)$/i;
var GLP = /\s*\((?:[^)]*[àâçéèêëîïôûùœ'’][^)]*|être|avoir|aller|venir|faire|dire|voir|savoir|pouvoir|vouloir|prendre|donner|parler|mettre|devoir|croire|boire|lire|écrire|partir|sortir|rester|tenir|apprendre|connaître|comprendre|attendre|ouvrir|vivre|suivre|rendre|mourir|naître|falloir|pleuvoir|plaire|valoir|recevoir|il y a|je|tu|il|elle|nous|vous|ils|elles|on)\)/gi;
var FRW = /(^|[\s(«“„'’])(le|la|les|une|des|du|je|tu|il|elle|nous|vous|ils|elles|est|pas|ne|que|qui|où|au|aux|avec|pour|dans|sur|se|d'|l'|qu'|j'|n'|s'|c'|d’|l’)(?=[\s'’,.?!)]|$)/i;

/* Immersion: Französisch automatisch erkennen (Wortliste aus dem Kurs) */
var FRLEX = {}; "abaissées abbreviations ability abonnement abord above abréviations absent absents absolu absolue absolument abstentions abstiens absurdité académie accent accents accentuent accentues accentué accentuée accentuées accepte acceptent accepter accepterais acceptes acceptez accepté accessibilité accident accompagnateur accompagne accompagnement accompagné accompagnés accord accorde accorder accourt accroche accrocherait accroché accrochée accrochées accrochés accueil accueille accueilli accueillir accusatif accusations accusons accusé accélère achat achats achetait acheté achevé achète achètent achèterai achèterais achèterait achètes achèvement acier acomptes acquiesce acquiescent acquise acquéreur acte acteur actif action actions active activement activité actualité actualités actuellement adapter adapté addition addresses adhérer adhésif adhésion adieux adjectif adjectifs administratif administration administrations administrative adopter adopté adoptée adorait adore adorent adoré adossée adoucissent adresser adresses adressée adultes adverbe adverbes adverbial adverbialpronomen adverbiaux affaire affaires affamé affichage affiche affiches affiché affilié affirmation affirmations affirmative affirme affronter afin agenouille agent agglutination agir agit agréable agréer ahead aide aident aider aidera aiderai aidez aidons aidé aidée aient aies aiguiser aille ailleurs aimable aimablement aimables aimais aimait aime aimer aimerais aimerions aimes aimez aimé aimée ainsi aisée ajouta ajoute ajoutent ajouter ajouté album aliments alla allais allait allemagne allemand allemande allemandes allemands allent allergic allergique allez allions allongent allons alltagsverben allume allumer allumée allèrent allé allée allées allés allô alors alpiniste alternance alternatives alterne alterner alémanique amabilité ambiance ambulance amené amicalement amie amis amitié amour amoureuse amoureux ampoule amuser amène amèrement amélioration améliorer amélioré analyser ancien ancienne anciennes anciens anfassen anglais angle anglicismes animait animals animateur animaux annexe anniversaire annonce annonces announcement annuaire annuler annulés année années anti antibiotique antidérapants antécédent antérieur antériorité août aperçoive apophonie apostrophe apparaissant apparaissent apparaître appareil appareils apparence appartement appartements appartenance appartient appear appel appela appelait appelez appellation appelle appellent appellerait appelons appels appelé applaudi applaudissements applaudissent applaudit apple apples applique appliquer appliquée apport apportait apporte apportent apporter apportes apportez apportons apporté apportée apportés apposition apprenant apprend apprendrais apprendre apprends apprenez apprenne apprennent apprenti apprentis apprentissage appris apprises approchant approche approché approchée approfondissement appropriée approuver approuves apprécient appuie appuyer apres après arbre arbres ardoise area argent argumenter arguments armchair armoire arracher arriva arrivant arrive arrivent arriver arriverez arrivez arrivions arrivé arrivée arrivés arrière arrosé arrêt arrêta arrêtait arrête arrêtent arrêter arrêtes arrêts arrêtèrent arrêté arrêtée artichaut articles artifice artisan artisans artischocke ascenseur asked asleep aspire assemblée asseoir assermenté asseyez assez assieds assiette assiettes assis assise assises assistance assistant assistante assistent assit association associations associative associe associer associé assoient assoit assumer assurance assurances assuré astuce astérisque atelier attachés atteignent atteindre atteint attend attendaient attendais attendait attendent attendes attendez attendrai attendrir attends attendu attendue attente attention attentivement attestation attire attirés attitude attrape attributes au auberge aucun aucune audibles audiovisuelle augmentation augmentent augmenter augmenté aujourd auprès auquel aura aurais aurait auras auriez aurions aurons ausculte ausfall aussi aussitôt auswendiglernen autant auteur authentique authentiques autodérision automne automobile autonome autorisation autorisations autorise autorisé autorisées autoroutes autour autre autrefois autrement autres autriche autrichien autrui autumn aux auxiliaire auxiliaires avaient avais avait avalaient avale avance avancer avancé avantage avantages avantageux avançons avec avenir avent avertissement avertissements aveu avez aviez avion avions avis avocate avoir avons avoua avoue avril ayant ayez ayons aéroport backpack bagages bagnole bague baie baignent bail bailleur bain bains baiser baisse balcon balcony ballon banana banc bancaire bancs banque banques banquier barbe barre base bases baskets basse bateau bathroom battre bavarde bavaria bavarois bavière beau beaucoup beautiful beaux becker bedeutend bedroom beer begin beignet beignets belge belges belgique belle belles belongs below beside besoin beurre bibliothèque bicycle bientôt bienvenue bike bilan bilingue bill billet billets birds birth biscuits bière black blague blagues blanc blanche blancs blanket blesser blessé bleu bleue bleus bloc block blue boire bois boisson boissons boit boivent bonheur bonhomme bonjour bonne bonnes bonnet bonnets bons bonsoir books boots bord bords bordures bosse bottes bottines bottle bottom bouche bouché bouchée bouchées bouclés bouge bouger bougez bougie bougies boulanger boulangerie boulangeries boulangère boule boulot bouquet bouquets bourdonne bout bouteille bouteilles boutique bouton boutons boxes boîte boîtes branches bras brasserie break breathe bref brefs breton bretzel bretzels brevet brillant brillants brillent brillé brise brièvement brodées broken brosse brouhaha brouillon brown bruit brun brune brut bruyant bruyants brève brûle brûlent buanderie bulletin bulletins bureau bureaucrate butterfly buttes buvez bâtiment bâton bébé bénéfice bénéfices bénéficiaire bénévoles bête bûche cabine cabinet cacherai caché cachée cadeau cadeaux cadre cafard cage cagnotte cahier cahiers caisse caisses calcul calcule calculer calculé calendrier called calm calme calmement calmer camion camionnette camions campagne canapé candidat candidate candidats candidature candidatures candles canettes canicules canne cannelle cannot capacité capital capitale capitalisation capitalised cardinal cardinaux careful carer carnaval carnet carrefour carrière cartable carte cartes carton cartons carême cases casque casquette casser casseroles cassée cassées casual catégorie causal cause causent causes causé caution cave ce ceci celle celui centaine centaines centimes centrale centres cents cependant cercle cerise certaine certains certes certificat certificats certitude ces cesse cessé cet cette ceux chacun chair chais chaise chaises chaleur chaleureusement chaleureux challenges chambre chambres champs chancelier chancelière chandeleur change changeait changement changent changer changera changerons changé chanson chansons chantait chante chantent chanter chantera chantes chanteur chanteuse chantier chantiers chanté chapeau chapitre chapter chaque charges chariot charte chasser chat chatte chaud chaude chaudement chauds chauffage chauffeur chaumont chaussettes chaussure chaussures chaussée chaîne cheap cheese chemin cheminée cheminées chemise chemisier cher cherchait cherche cherchent chercher cherches cherchiez chers chestnut cheval chevaux cheveux chez chichis chiffre chiffres child chips chocolat chocolats choisi choisir choisis choisit choix chorale chorales choses chou choux chronomètre chuchote chuis chute châle château châtelet chèque chère chérie chômage ciel cimetière cinema cinq cinquantaine cinquante ciné cinéma circonscription circonscriptions circuit circulation cire citation citations cithare citizens citoyen citoyenne citoyens citron cité civil civile civilisation civique clair claire clairement claquez clarifier classe classer classes classées classés clause clerc cliché client cliente clients clientèle clignote climat climatique clin clinique cloches clocks closes cloth clothes clou clubs clé clémentines clés clôture coalition coat coca cocher code coin coins colis colle colleagues collection collectionnait collier collocations collèges collègue collègues collé colocation cologne coloré colorées colorés colour colourful colours colère combat combien combinaisons comique comité commande commandent commander commandes commandé commence commencent commencer commencerai commencez commencé comment commentaire commentaires commentary commença commençons commerce commerçant commerçants commission commun communal commune communes compacts compagne compagnie compagnon comparaison comparaisons comparatif compare comparer compares comparison comparé complets complexes compliment compliqué complète complément compléments compléter comporte compose composition composter composées composés compote compound compounds comprehension comprenait comprend comprendraient comprendras comprendre comprends comprenne comprennent comprennes comprimé comprimés compris comprise comprises comprit compromis compréhensible compréhension comptabilité comptais compte comptent compter comptes compteur comptez comptoir compté compulsory compétences compétent compétente concernant concerne concerts concession concierge conclu conclure conclusion conclut concombre concordance concrètement concurrents cond condenser condensée condensées conditionnel conditionnelles conditions conducteur conduises conduits confettis confiance confidentialité confidently confie confier confirmation confirmer confiture confié confond confondre confort confuse confusion confusions congé congés conjonction conjonctions conjugaison conjugate conjugue conjuguer conjugues conjugué conjunctions connais connaissais connaissait connaissance connaisse connaît connaître connecter connecteur connecteurs connexion connu connue connus consciemment consciencieux consciente conseil conseilla conseille conseiller conseillère conseillé conseillée conseils conserver considérable considération considérer consigne consignes consignée consignées consolé consommateurs consommé consonant consonants consonne consonnes constamment constate constaté constituée construction construire construis construisent construit construite consultation consulte consulter conséquence conséquences conséquent contact contacter contactera contactons contenait contenance conteneur conteneurs contenir content contente contentes contents contentés contenu contes contester contexte contient continuait continue continuent continuer continues contractions contraire contraires contrat contrats contre contredire contredis contrepartie contribuer contrôle contrôlent contrôleur contrôleurs contrôlé convaincante convalescence convenir convention convenu conversation conversations conviennent convient convoque cook cooker cool coopération coopérative coordination copie copies copine coquilles cordialement corner cornes corps correct correcte correctement correctes corrections corrects correspond correspondance correspondant correspondante corrige corrigeait cost costume cotisation couche couchent coucher couches couchez couchons couchés coucou coulaient coule couleur couleurs couloir couloirs countries country coup coupe couper coupez couple coups coupure coupé coupée cour courage courant courante courantes courants courent courir couronne courriel courrier courriers cours courses court courte courtes courts courtyard couru couteau coutumes couvercle couverte couverture couvertures coûte coûtent coûter coûts coûté cravate cream creuser creux crevé criait crie crient crise crises critique critiquent crié crockery croire crois croise croiser croit croustillante croustillants croyait croyez crut crèche crèches crème crédit créerons crêpe crêpes cucumber cuir cuire cuisine cuisiner cuisinerons cuisines cuisinier cuisinière cuisse cuisson cuit culture culturelles cupboard cups curieuse curieux curiosité customs cycliste câble câbler câbles cède célibataire célèbre célèbres côté côtés cœur cœurs daily dairy danger dangereuse dangereux dans date dates datif daubigny davantage de debout decimal declension declining dedans degrees degré degrés dehors delà demain demanda demandait demande demandent demander demanderai demanderais demanderons demandes demandez demandons demandé demandée demandés demi demie demonstrative dense dents departure depends depth depuis dernier derniers dernière dernièrement derrière descend descendent descendre descends descendu descendue descriptions dessein dessert dessina dessiné dessinées dessous dessus destinataire deux deuxième deuxièmement devais devait devant devenir devenu devenue devenus devez devienne deviennent deviens devient devine deviner deviné devoicing devoir devoirs devons devrais devrait devriez devrons dialecte dialectes dialogues dials dictionnaire dieu difference difficile difficiles difficult difficulté difficultés diffusé diffèrent différemment différence différences différente différentes différentiel différents digne dimanche dimanches diminutif diminutives dinde dingue dinner dinosaure diphtongue diplôme diplômes dirais dirait dire direct directement direction directions directs diriger dis disait disant discours discret discrétion discussion discussions discutent discuter discuté dise disent disions disjoncteurs disjoncté dislocation disons disparaissaient disparaisse disparaisses disparaît disparaître disparu dispose disposition disputait dispute disputent disputer disputions disputés disques dissertation dissolution dissout dissoute distance distinction distinguent distinguer distingues distinguées distraction distribue distributeur distribution distribué dites divorced dizaine dizaines docteur doctoresse document documenter documents doigt doigts doing dois doit doivent domestiques domicile domiciliée dominant dominical dommage dommages donc donna donnaient donnait donne donnent donner donnera donnerait donneront donnes donnez donnons donné donnée données dons dont doorway dormais dormi dormir dors dorées dossier dossiers double doubles douce doucement douche doucher douleur douleurs doute douter doutes doux douzaine douze doué dragon drapeau drawer dress drink drinks drives droit droite droits dropped drops drôle duquel durabilité durable durcissement dure durent dures durée dès déambulateur déballe débat débattre débit débordent débrouille débrouiller début débuts décembre décerner déchets déchetterie décide décider décidé décidée décimale décisif décision décisions déclaration déclare déclarer déclaré déclarés déclencheurs déclinaison décliner décomposant décompose décomposer décor découpe découpé découvert découvre découvrir décrire décris décrit décroche déductions défaut défauts défectueux défendre défile défilé défini définis définitif définitive défis dégage dégoûts déguise déguiser déguisé déguisés dégât déjeuner déjà délai délais délicatement délicieux démarra démarrage démarre démarrera démarré démentie démocratie démocratique démonstratifs déménagement déménager déménagé dénouer dépannage dépannages départ dépassé dépend dépendance dépense dépenses dépit déplacement déplacements déplie dépose déposer déposé députés dépêche dépêché dépôt déranger déranges dérivation déroule déroulement désaccord désespéré désigne désigné désinscrire désir désirez désolé désolée détachement détachés détail détaillée détails détende détermine détient détour détourne détournent détruite développement développé déversent dévisse déviée dévoilée déçu dîne dîner dîné dû eating eats eau eaux echanger ecrire effective effectivement effet effort eggs ehrgeizig eiffel eight eighty either elements elephant elle elles emails emballages emballé emballés embarras embauche embaucher embout embrasse embrassèrent embrassé embrassée embrassés emmené emmène emménage emménagé emphasis emploi emploie emploient emplois employer employeur employé employée emporté emprunte emprunter empruntez empruntée empêchaient empêché en encadrement encadrer encadrée enchaînement encore encre endort endroit endroits ends energien enfance enfant enfantin enfants enfile enfiler enfin enfui engage engagement englischer enlever enneigées enquête enregistré enregistrée enseignante enseigne ensemble ensoleillé ensuite entend entendait entendes entendit entendre entendu entendue entendues entendus entfernung enthousiasme enthousiaste enthousiastes entière entouré entra entraient entraîna entraîne entraînement entraîner entraîneur entre entrelacés entrent entreprise entreprises entrer entretien entretiens entrez entrèrent entré entrée enveloppe envie environ environnement environnementaux envisage envisageable envisageons envoi envoie envolent envoyer envoyez envoyé envoyée erbitten erreur erreurs escalier escaliers escalope espacée espagne espoir esprit esprits espèces espère espérait espérer espéré esquisses essai essaie essayage essayez essentiel essentielle essentiels essoufflée essuie essuyait essuyant est estimer estimée estomac et etant euphémismes européen européenne européennes euros eut eux exact exacte exactement examen examens examinateur examiner examiné exams excellence excellent exception exceptionnels exceptions exclu excuse excuser excuses excusez exemplaire exemple exemples exerce exercent exercice exercices exercises exerçait exige exigent exiger existait existante existants existe existence existent exit expert expertises expire expiré explained explication explications expliqua expliquant explique expliquer expliquerai expliques expliquez expliqué expliqués exposé expression expressions expressément exprime expriment exprimer expéditeur expéditrice expérience externat extra extraordinaire extrême extrêmement extérieur exécuta face faces facile facilement faciles facteur factuelle factuels facture factures facultatif facultative faible faibles faiblesses faim faire fais faisais faisait faisant faite faites faits falloir fallut fameux familiar familiarités familier familiers families familière familièrement famille familles fantôme farce farine farm fasse fasses fassiez fassions fatigant fatigue fatiguent fatigué fatiguée fatigués faudra faudrait fausse faussement faut faute fautes fauteuil faux faveur façon façons female femelle femme femmes fenêtre fenêtres fera ferai feraient ferais ferait feriez fermant ferme ferment fermer fermeture fermez fermons fermèrent fermé fermée fermées fermés ferons ferrures festtage fetch fetches feu feuille feuilles feuilletant feuillette feux fiabilité fiable fibres fiche fichus fields fier fierté fifteen fifty figure figures figées fille filles filme fils finale finalement finales financement financer fine finement fines fini finie finir finirai finisant finissant finissons finit fisc fiscal fiscales fiscaux fish fixation fixe fixer fixes fixé fière fièrement fièvre fleurissait fleurissent fleurs flocons flour flowers fluide fluides flèche foie fois folie fonction fonctionnaire fonctionne fonctions foncé fond fondamentale fondation fonds fondu fonte food foods foot forbidden force forces forfait forgotten fork formaliste formateur formation forme formel formellement formeln formels forment former formes formidable forming formulaire formulaires formulations formule formuler formules fort forte forts forum forward forêts foudre foule four fourchette fourmis fournil fournée fourré fous foutu fractions fracture fragewoerter fragile fragiles frais france franchement franchise francophone francophones français française françaises frappe fraîche fraîches fredonne fredonnement fresh fridge frigo frites froid froide froidement froides froids froissée fromage fronce front frontale frontière frotte fruit fruits frère frères fréquence fréquent fréquente fréquentes fuir fume fumer fumier furniture fuse fusibles fut future fuyons fâcher fâché fève fédéral fédérales félicitations félicite féminin féminine férié fériés février fête fêter fêtes fêtons fêté gagnais gagnait gagne gagnent gagné galant gant gants gaps garanties garde gardent garder gardez gardienne gardé gardée gardées gare garer gars garçon garçons gaspillerais gateau gauche gegliedert gelé gemischt genou genoux genres gens gentil gentille gentils gentiment germanophones geschweige geste gestes gewachsen gilet girafe girl glace glaces glaciers glance glisse glisser glissé glissée globale globe glycémie goal goncourt goodbye goods gorge gouttes gouverne gouvernement gouvernent goût goûte goûts gradation grain grammaire grammar grammaticaux grammes grand grande grandes grandi grandissent grands graphique graphiques gras gratuit gratuitement grave gravement great green greeting greetings grelotte grenier grillée grimace gris grise grisonnant gros grosse grossiste groupe groupes grue grâce grève grèves guichet guide guidon guindé guirlande guirlandes guise guitare guérison gâcher gâteau gâteaux gémit génial génitif généalogique général générale généraliste générations générique générosité gérant gérer gérée gênant gênants gêné gîte habille habiller habillez habillons habit habitais habitant habitants habitation habite habitent habiter habiterait habites habitez habitions habitons habitude habitudes habituelle hair haleta hall hallway hambourg handwriting hang hangs hanovre hard hasard hausse haute headache heavy hebdomadaire hello helped herbe herbes hessois heure heures heureuse heureusement heureux histoire histoires hiver hivers hiérarchique hocha hoche hoché homes hommage homme hommes honest honneur honnête honnêtement honnêtes honnêteté honte horaire horaires horloge horrible hors horse hospital hour housing huile huit humeur humides humming humour hundreds hungry hurry hurts husband hygiène hypertension hypothèque hypothèse hypothèses hypothécaire hypothétiques héberge hébergement héritage hésita hésitait hésitant hésitante hésite hésitez hôpital hôtel hôtels ici identifiant identiques identité idée idées il illimité illumine illustrer illustrée illustrés ils images imagées immense immeuble immeubles immigration immobile immobilier immobilière immobilières immédiatement impatiente imperative imperméable imperméables impersonnel impoli importance important importante importantes importants importe imposition impossible impression impressionné imprime imprimer imprimerie imprimé improbables impératif impôt impôts inauguration incertain incident inclusif inclut inconnu inconnue inconnus inconvénient inconvénients incroyable indefinite indemnisation indic indicateurs indicatif indication indications indices indique indiquer indiqué indiquée indirect indirecte indirectement indirectes individuels indéfini indéfinis indépendant indéterminée infinitif infinitifs infirmière infléchies info informations informel informels informer informé inoffensives inquiète inscription inscrire inscris insectes insects inseparable inside insister insofern inspecte installa installation installations installe installent installer installé installés instance instant institutions instruction instructions insère inséparable inséparables intelligent intentions interdiction interdictions interdire interdit interdits intermédiaire intern internship interpréter interrogatif interrogatifs interrogation interrogativ interrogative interrogatives interroge interrompre interrupteur intervention interviewées intervint intonation introduce introducing introduction introduisit introduit introduite intégration intéressant intéresse intéresser intéresses intérieur intérêt intérêts inutile invalidité invariable invariables inventaire inverse inversement inversés investir investitures invisibles invitation invitations invite invitent inviter invites invitez invitons invité invitée invités involontairement inès inégalité irais irez ironique irons irréel irréelle irréelles irréels irrégulier irréguliers irrégulières isolement isoloir issus italian italie itinéraires jacket jamais jambe jambes janvier jardin jardinage jardins jaune jaunes jauni jaunies jetables jeter jette jettent jetty jeté jetée jeudi jeune jeunes jeunesse jeux jeûnait jobs joie joins jointe joke joli jolie jolies jouais jouait joue jouent jouer joues joueurs jouit jour journal journaliste journalistiques journaux journée jours joué jouée joyeux juice juillet juin jumper juridique juriste juristisch jusqu jusque juste justement justes justice justificatif justificatifs justification justifier kaninchen keys kindly kinds kinésithérapeute kiosque kitchenette kitchens kneels knife knocks konjugation konjugiert kontoauszug la lac lachaise lady laisse laisser laissera laissé laissée lait laiton lamp lampes lancé langage languages langue langues lança lapin laquelle large larme larmes larron latine latéraux laughing lave laver lavé lays le leave leaves lecteur lecteurs lecture lendemain lentement lents lequel les lettre lettres lettuce leur leurs leva levain levant levez levier levons levé levée levées lexicaux leçon liaison liberté libre librement libres licence liens lieu lieux lights ligne lignes likes lilas limite line linking lion lionne lirai lire lirons lisait lisant lise lisez lisible listen listening listes lit littéral littéralement littérales littérature lived livraison livre livres livret livrons livré livrée liège lièvre locale locataire locataires location locuteurs locutions logement logements logiciel logique logiquement logiques loi loin lois loisir loisirs long longs longtemps longue longuement longues longueur looking lorry lors lorsque loto loudly loue louerons loup lourde lourdes lourds love loves lower loyer loyers lui lumière lumières lunchtime lundi lune lunettes lustres luxembourg lycée lycées lying là lâche lève lèvent lèves lèvres légal légale légalement légers légumes légère légèrement lésé lézami ma machine machines madame magasin magasinage magasins magazine magazines magistral magnifique mains maintenant maintenir maintien maire mairie maison maisons majuscule majuscules malade maladie male malentendus malgré malheur malheureuse malheureux maman mamie manager mandataire mandatés mange mangeaient mangeait mangent mangeons manger mangerions mangerons manges mangez mangions mangé mangée manin manipulait manière manières manquait manque manquer manqué manteau manteaux manuel manuels marchais marchait marchand marchande marchant marche marchent marchera marches marché marchés mardi mari marier marine marié mariés mark marque marquer marqueurs married marron marronnier marrons mars masc masculin masculins masque match maternelle matin matins mauvais mauvaise mauvaises maux maximum maître maîtriser measures meat medicine meets meilleur meilleure meilleurs melon membre membres memory menacé mener mensualités menti mention menton mené merci mercredi merveilleux mes mesdames messages messieurs mesure mesures mesuré meteo mets mettent mettez mettons mettre meubles meures micro midi mien mienne mieux milieu milk mille milliers millions mince minimum ministre minuit minuscule minuscules minutes minutieuse minérale miracle miroir mirror mise mises mixed mixtes mnémotechnique mobile mobilisé modales modaux mode modes modifier modifié moduler modèle modèles modératrice modérée moine moins mois moitié moments mon monarchie monde money monnaie monosyllabiques monsieur montagne montagnes montags montant montants monte montent monter monterais montez months montrant montre montrent montrer montrerais montres montrez montré montrée montèrent monté montée montées moque morceau morceaux mord mort morte mosaïque mot moteur moteurs motifs motivation motivationsschreiben moto mots mouche moucher mouchoirs mouillée mouillées mountains mourir mousseux moutarde mouth mouvement move moved moves moyen moyens muet muettes muguet mule mulled multimètre multirisque munich munichois municipal municipale municipales mur murmura murmure murmurer murmuré murs musique musée mâle mât mèche mène mère mètres méchanceté médecin médecine médecins médias médical médicale médicales médicament médicaments médicaux mélange mélangent mélodie mémoire ménagères métal métaphores méthode métier métiers métro météo même mêmes nagent nager nagé naissance names napkin nappe narratif nasales natifs nationale nationality nature naturel naturels nausée naître ne negated negates negativ neige neigeait neigera neighbour nerfs nerveuse nerveusement nerveux nettoyer nettoyé neuf neunzehnhundertneunundneunzig neutre neutres neuve nez nice nicolas nier nique niveau niveaux nocturne noir noire nombre nombres nombreuses nombreux nominales nominalisation nominalisations nominaliser nominatif nommer nommes noms non nonobstant nord normalement normales noter notes notice notices notification notifier notre noté nourrissait nourriture nous nouveau nouveaux nouvel nouvelle nouvelles novembre noël nuancer nuances nuancés nuire nuit nuits nulle nullité numbers numériquement numéro numéros nurse néanmoins nécessaire nécessaires nécessité néerlandais négatif négation négative négociation négocient négocier nôtre objectif objectifs objection objet objets obligation obligations obligatoire obligatoires obligée observait obstacles obtient obéi occupe occupé octobre odeur offert offices officially officiel officielle officiellement officiels offre offres offrir oignon oiseau older ombre omet oncle onde ont onze onéreux opened opinions oppose opposite opposition oppositions optimiste opérateur orage oral orale ordering orders ordinal ordinateur ordinaux ordonnance ordonnances ordonner ordonné ordre ordres ordures oreille oreilles organic organiques organisa organise organiser organisions orgue orgues orientation orientations origine orné orthographe orthopédiste osé oublie oublier oubliez oubliiez oublié oubliée ouest oui ours outils outre outside ouvert ouverte ouvertes ouverture ouvre ouvrent ouvrez ouvrier ouvrir ouvrit ouvrons owned owner oxygène où page pages paie paiement paiements paierez paies paille pain pains paire paires paix palier panne panneau panneaux pantalon paon papi papiers papillon paquet paragraphe paraisse paraissent parallelen paramètre parapet paraphe parapluie paraît paraître parc parce parcelle parcimonie parcours parcourt pardon pardonner pareil parenthèse parents parfait parfaite parfaitement parfaites parfois parfum parfumées parisiens parlaient parlais parlait parlant parle parlement parlementaire parler parlerait parles parlez parlons parlèrent parlé parlée parole paroles parquet pars part partage partagent partagèrent partagées partais partait parte partenaire partent partes partez parti participants participatif participation participe participes participiales participiaux participiez particularités particules particuliers particulièrement particulières partie partiel partions partir partira partirai partirait partis partit partitif partitions partons partout parts parue parvient pas passage passaient passant passants passe passent passeport passer passera passerais passerelle passez passif passionnés passive passons passé passée pasta pastilles patience patiente patients patrie patries patron patronne pauses pauvre payants payer payez paying pays paysage paysages payé payée peau peigne peindre peine peint peinte peintre peints peinture peiné pelouse pencher penchée pendant pendule pensa pensais pensait pensant pense penser penses pensez pensé pensée pente pentecôte perceuse perceuses percolateur perd perdons perdre perdu perdue perfection perforation performances perles permanence permanent permets permettait permettent permettez permettre permis permission perrot pers personne personnel personnels personnes persons perte perçage peser petit petite petites petits pets peu peupliers peuplée peur peurs peut peuvent peux pharmacie pharmacien pharmacienne pharmacies philatélie phones photo photos phrase phrases piano picks pictures pied pieds pierre pierres pigeons pile pilote pince pink pique pirate pirates pire piscine piste pièce pièces piège pièges piéton placer places placée plafond plage plaie plaies plaindre plains plainte plaire plaisait plaisantent plaisanteries plaisir plancher planifier planning plantes plaque plastique plat plate plateau plates platform platines plats plaît plein pleine pleines pleins pleite plenty pleurait pleure pleurer pleures pleuré pleut pleuvait pleuve pleuvoir pleuvrait plomb plonge pluie plume plupart pluriel plusieurs plutôt plâtre pneus poche poches pochette poids point points pointure pointures poire poires pois poisson poissons poitrine poivron poli polie polies poliment polis politesse politique politiques pollue pollution polonaise polyvalent pommade pomme pompe pompiers ponctualité ponctuel pont populaire porc porcelaine port portable portait portant porte portent porter porteras portes portier portrait portugal porté portée portées posa posait posant pose poser poses posez positif positive possesseur possession possessive possibility possibilité possibilités possible possibles possède possédait postal postale postales postcode poste postposé postule postuler postulé posé posée posés potato potatoes poubelle poubelles pouce pouces pouls poumons pour pourboire pourboires pourcentage pourquoi pourra pourrai pourrais pourrait pourriez pourrions pourtant pourvu poussa pousse poussière poussé pouvais pouvait pouvez pouvions pouvoir pouvoirs pouvons poème poésie prairie praticable pratique pratiquer prefix preisfrage premier première premièrement premières prenait prenant prend prendrais prendre prends prenez prennent prennes prenons prescris presque prestige pretzel pretzels preuve price prie prier prime princesses principal principale principales principe printemps prioritaire priorité priorités pris prise prises prit privée prix probable probablement problème problèmes processus prochain prochaine prochaines proche proches procuration procès procéder procédés products produisions professeur professeure profession professionnel professionnelle professionnellement professionnels profit profite profondément progrès prohibitions projet projets prolongé promenade promener promesse promets promettre promis promoteur promotion promènent pronom pronominal pronominaux pronoms prononce prononcer prononciation pronounce pronounced pronunciation proportion propos propose proposer proposerais proposition propositions proposé propre proprement propres propriétaire pros prospectus protection protège protèges protégeais protéger protégé prouve prouver prouvez proverbe proverbes proximité prudemment prudence prudent prunes près préalablement préavis précaution précipite précipiter précipité précis précise préciser précision précisément précède précédent préfecture préfixe préfixes préfère préférence préférences préférer préférerais préféré préférée prélèvement prénom prép préparation prépare préparent préparer préparé préposition prépositionnel prépositions présence présent présentateur présentation présente présenter présentes présents présentèrent présentés président présidente présidentielle prétend prétendent prétentions prétérit prévaloir prévenir prévenu prévenus préviens prévisions prévoir prévoyance prévu prêt prête prêter prêtes prêté prêtées publication publicités publier publique publié puces puis puisqu puissant puisse puissent puisses pull pulls punctuation puni purple pyjama pyrénées pâle pâles pâli pâlit pâques pâte pâtes pâtisser pâtisserie père pèse péniches pénurie période pétrin pêcheur pôle quai qualifié qualifiée qualité qualités quand quantities quantité quantités quarante quart quarter quartier quatorze quatorzième quatre quatrième que quel quelles quelqu quelque quelques quels questions queue qui quinze quitta quittance quitte quittent quitter quittez quitté quoi quoiqu quoique quotidien quotidienne québécoise quête rabais raccordement raccordé raccourcir raccourcis raccroche raccroché racle racontait raconte raconter raconterais racontes raconté rade radiateur radical radicaux raide raides rain raises raisin raison raisons ralenti ralentit rallonge rame ramena randonner randonné randonnée range rangeant rangent rapide rapidement rappel rappelle rappellera rappelé rapport rapportant rapporte rapportent rapporter rapportes rapports rapporté rare rarement rares rassied rassurant rassures rater ratisbonne rattraper raté ravi ravie raye rayer rayonne rayons rayé recette recettes recharger recherche recipes recommandation recommandé recommandée recommence recommencer reconnais reconnaissable reconnaissait reconnaissance reconnaissant reconnaisse reconnaissent reconnaît reconnaître reconnue recourir recours recouvre rectificatif rectificative recule reculée recyclage recycler redevance redevenu redoutait redresse refait referma refermé reformuler refus refuse refusent refuser refuserait refuses refusé regard regarda regardait regardant regarde regardent regardes regardé regardés registre registres regret regrette regretter rejette rejoindre relancer relatif relatifs relations relative relativement relatives relie relief relier religieux relire relisait relit reliées relu relève remarque remboursable rembourse remboursement rembourser remember remercie remerciements remercier remercié remet remets remettre remis remise remises remonte remontée remplace remplacement remplacent remplacer rempli remplir remplis remplissage remplissent remplissez remporte remporter remue renard rencontre rencontrer rencontres rencontré rencontrée rencontrés rend rendent rendez rendre rends rendu rendus renoncer renoncé renouvelables renouveler renouvellement renouvelé renseigne renseigner rentabilité rentable rentrais rentrant rentre rentrent rentrer rentré rentrée rentrés renvoie renvoyer repair repars repart repartir repas repeat reportages reporter repos repose reposer reposez reposé reprend reprendre reprends reprise reprocher reproduira représente représentent représenterait représentées repère residence respect respecte respecter respectueux respecté respire respirer respirez responsabilité responsabilités responsable ressemblait ressemble ressemblent ressent ressortissants resta restais restait restauration restaurer reste restent rester resterai resterait resteras resterez resterons restez restiez restions restons resté restée restés retard retenu retenue retenues retiens retient retirer retires retour retourne retournent retourner retraite retraité retrouvailles retrouve retrouver retrouvons retrouvé retrouvée retrouvés revanche revenait revenir revenu revenus reviendrait reviennent reviens revient revoir reçois reçoit reçu reçue rhume rhème riant rice riche rideau ridicule rien rient rieuse rincer rire rirent risque risques risquée rive riverains rivière rivières robe robes robot roll rome rompue rond ronde rondes rongent rooms rouge rouges rougi rougissant rougit rougée roulant roulé route routine rouverte rouvre ruban rubrique rue rues ruisseaux rumeur running runs rythme règle règlement règles règne réagir réalise réaliser réalisé réalisés récent réception réceptionniste réceptionnée réchauffement réciproque récit récits réclamaient réclamation réclamations réclamer récolte récompenses réconcilie réconcilient réconcilier récréation récupères récupérer récupérez rédacteur rédaction rédige rédigea rédigent rédiger rédiges réduction réduire réel réessaie réflexif réfléchi réfléchir réfléchirais réfléchis réfléchit réfrigérateur réfutation référence région régionale régionales régionaux régions réglementé régler réglé régulier réguliers régulièrement réjouir réjouis réjouit rémunération rénové répandu réparation réparations répare réparer réparera répartie réparé réparée répond répondit répondre réponds répondu réponse réponses réprimandé réputée répète répéter répétez répétition répétitions réseaux réserve réserver réserves réservé résiduelles résiliation résilie résilier résolut résolvez résoudre résous résultat résulte résumé résumés rétablissement rétracterai réunion réunir réunis réunit réussi réussir réussiras réussirons réussis réussisses réussissions réussissons réussit réutilisables réveil réveillant réveille réveillon révise réviser révèlent révélée réécrit rééducation rêvait rêve rêvent rêver rêves rôle rôti sa sachent saches sacré sacrés sacs saint sais saisir saisissait saisons sait salad salaire salaires salariales salarié salariés salive salle salon salt salue saluer salut salutation salutations salué salzbourg salé samedi samu sans santé sapin sarcasme sarcastique saturdays satzmuster saucisse sauf saura saurai saurais saurons sausage sautant saute sauvages sauve sauver sauvez sauvé savais savait savent savez savoir savon savons saxon saying scarf sceptique schwarzfahren schéma science scientifique scientifiques scientist scintillant scintille scolaire scène scénario se sealed search seasons second seconde secondes secoue secouristes secours secoué secret secrétaire secteur seize selon semaine semaines semble semblent semelle semestre semestres semi sens sent sentait sentiment sentiments sentir separates separation sept septembre septième sera serai serais serait seras serez series seriez serions serons seront serre serrer serré serrée serrées sers sert servait serveur serveuse servi servir servit ses seuil seul seule seulement seuls shall shapes shelf shining shower siblings side sien sienne sifflets sigles signa signalent signaler signalisation signature signaux signe signer signez signifie signifient signs signé signée silence silencieuse silencieux silent similar simplement simples simulation simultané simultanéité singulier sinistre sinon sirop sister sisters site sites sitting situations situer sixième sizes siège sièges skin skirt slanting sleep slow slowly small smells snows sociale sociales sociaux société socket soie soient soigner soigneusement soigné soignée soignés soir soirs soirée sois soit soixante solde soleil solennel solennelle solidarité solution solutions sombre sombres somme sommes son songeuse sonnait sonner sonnette sonné sons sont sore sors sort sortait sorted sortent sorti sortie sorties sorting sortir sortis sortit souabe souci soucier soucieux soucis soudain soudure souffle souffre souhait souhaite souhaiter souhaiterais souhaits soulager soulagée souligner soup soupe soupire source sources sourcil sourcils sourd sourde souri souriant souriante sourire souris sourit sous souscripteur souscription soutenir soutenu soutenue soutiennent soutient souvenir souvent souviendra souviens souvient soyez soyons spain speaking sportive spring spéciale spécialiste spécialisé spécialisée spécialité square squirrel stable stage stagiaire stall stamp standard standing stands star starter starts stations statistiques stattfinden statuts stays steak steps stipulation stipulé stollen story straight strangers stratégie stratégies street stressed strict structure structurer structurée strudels styles stylistiques stylo subj subjectif subjectifs subjective subjonctif subordination subordonnée subordonnées substance substantivé substantivés substitutes subvention subventionné succession succès sucre sucré sucrés suffisent suffit suffixes sugar suggère suis suisse suit suite suivant suivante suivants suivent suivre sujet sujets summer sundays superficie superflu superlatif supermarché supermarket supervision supplémentaire supplémentaires support supporte supportés supposition suppositions supprimé supprimée supprimés supérieur supérieure sur surchargée surface surfeurs surgery surlendemain surname surprennent surpris surprise sursauter surtout surveiller survenu survivrons suspensive suture suturée sweet sweets syllabe syllabes sylvestre sympa sympathique sympathiques symptômes synonymes syntaxe synthèse synthèses système systèmes systématiquement sèchement sème séance sécu sécurité séjour sénat sénégal sénégalais séparable séparables sépare séparer séparé séparée séparément séparés séries sérieusement sérieuses sérieux sévère sûr sûre sûrement sûrs sœur sœurs ta tableau tableaux tables tablet tablier tabouret tabous tache taches tageszeitung tahk taille tailles tairai tairait taire taisent tait talk tampon tandis tant tapais tape taper tapez tapis tard tasses tastes taupinière taureau taux technicien technicienne technique techniques teeth tekamolo telephone telle tellement temperature température tempête tenais tenait tenant tend tendances tendant tendu tenez tenir tens tense tension tenu tenue terme termes terminaison terminaisons terminé terminée terms terre terrible teste tester textes thanks theatre thermos thick thinking this thought thousand thunderstorm thème thèmes thé théière théorie tick ticket tickets tienne tiennent tiens tient tiers tightly timbre timetable timide timidement tint tips tira tired tirelire tiroir tissu titre titres titré titulaire toi toilet toilettes toit toits tomates tombait tombe tombent tomber tombé tombée tombés ton tondeuses tondre toniques tooth torchon tort touche touchent touché touchée toujours tour touristes tournaient tournant tourne tourner tournevis tournez tourné tous toussaint tousse tousser tout toute toutefois toutes toux town toxique track tracé traditionnellement traditions traducteur traduction traduire traduis traduisent trains trait traitant traitement traiter traits traité traitée trajet trajets tramway tranquillement tranquilles tranquillité transformer transférée transmettons transmis transport transports travail travaillait travaillant travaille travailler travaillerais travailles travailleur travaillez travaillons travaillé travaux travers traversant traverse traversent traverser traverses tray traîne traînent tree treize tremblaient tremblait tremblant tremblants tremble tremblent trembler trempé trente tribunal trie trier tries trinque trinquer trip triphasés triste tristement tristesse trié trois troisième troisièmement tromper trompette trompé trop trottinette trottoir trottoirs trousers trouva trouvait trouve trouvent trouverez trouverons trouvions trouvé trouvée truc true très trébuche tréma trémas trésor trésorier trésorière tu tuesdays tutoie tutoiement tutoient tutoyer tutoyons tutrice tuyau tuyaux type types typique typiques tyrol tâche tâches télé téléphone téléphoner téléphones téléphonez téléphoné téléphonées télétravail télétravailler télévision télévisé tête têtes têtu têtue tôt umformulieren umlauts un underground une unes uniforme union unique uniquement unis units unité unités univers universelle universitaire université unpacking unregelmaessige urgence urgent urgentiste urne usagé usine ustensiles usés utile utilisateur utilisation utilise utilisent utiliser utilises vacances vaccinations vaches vague vaguement vaillant vais vaisselle valable valence valentin valeur validate valider valise valises variable variables variations varie varier variée variété vaut vegetable vegetables vegetarian veille venais venait venant vend vendeur vendeuse vendit vendrai vendrait vendre vendredi vendu vendue venez venir venons vente ventilateurs ventre venu venue venus verbale verbales verbaux verbe verbes verbo verra verre verres verrez verrions verrons vers verse versetzen versions versée versés vert vertige vertiges verts vertus verwandte veste vestes vetements veuille veuillez veulent veut veux viande vibra vibrates vibre victoire vide vider vides vidéo vie vieil vieille vieilles vieillis viendra viendrai viendrait viendrions viendront vienne viennent viennes viennoiseries viens vient vies vieux vigueur village villages ville villes vin vingt vins vint violemment virement virer virgule virgules visa visage visages visite visiter visiterons visites visiteurs visité visse visuel vite vitesse vitre vitrine vitrée vivant vivante vivent vivre vocabulaire vocalique vocaliques voici voie voies voilà voilé voir voire vois voisin voisinage voisine voisines voisins voit voiture voitures voix vokabeln volontiers volonté volume vont vorwerfen vote voter votre voté voudrais voudrait voudriez voudrions voudront voulaient voulais voulait voulez vouliez voulions vouloir voulons voulut vous vouvoie vowel vowels voyage voyager voyages voyageur voyait voyant voyelle voyelles voyez voyons vrai vraie vraiment vrais vue vues vécu vélo vélos vérifie vérifient vérifier vérité vêtements vôtre vœux wait waiter walking wall wardrobe washing watch ways wear wednesday week welcome wheelchair wiederkehr wife wifi wild wille windows windy wine worker yaourt yeux zeitverschiebung zero zinc zumal zurich zusammengefasst zweihundertdreiundvierzig zèle zéro âge âgé âgée âgées âme ça écart échange échanger échanges échangé échantillon échantillons écharpe écharpes échec échelle échoue échouer échoueriez échoué échéance éclair éclaire éclairée éclata éclate éclatent éclats éclaté école écoles économie économise économiser écoutait écoutant écoute écouter écoutes écouté écoutée écran écrie écrirai écrire écris écrit écrite écriture écrivais écrivait écrivent écrivez éditoriaux égal égalité église églises égoïste élan élargir électeur élection élections électorales électricien électriciennes électricité électrique électriques électronicien électronique électrotechnique élevé élevée élision élit éloignée élue élysées élève élèvent élèves élégamment élément éléments éléphant élévation émissions émoticônes émotion émotions ému émue énergie énergies énerve énerver énigme énorme énormes énumération épais épargne épargnent épaule épaules épeler épelle épines épiphanie épisode épithète épithètes épluche époque éprouve épuisé équipe équipes équivalent équivalents établissement étage étages étagère étagères étaient étais était étaitait étanches étant étape étapes état états éteignons éteint étend étendu étendue étendus étiez étions étiquette étoiles étonne étonné étourdie étranger étrangers étrangère étude études étudiais étudiant étudiante étudiants étudie étudient étudier été évidemment évident évidente évite éviter évitez évités évolue évolution événement événements êtes être êtres œil œillères œufs œuvre regarder emporter voler enseigner bavarder revendiquer exercer marcher attendre qn qc".split(" ").forEach(function(w){ FRLEX[w] = 1; });
var DEFR = { "trottoir": 1, "ticket": 1, "tickets": 1, "hotel": 1, "taxi": 1, "bus": 1, "tram": 1, "film": 1, "restaurant": 1, "menü": 1, "menu": 1, "nom": 1, "chef": 1, "chance": 1, "rente": 1, "orange": 1, "marron": 1, "rose": 1, "violet": 1, "baguette": 1, "croissant": 1, "creme": 1, "crème": 1, "niveau": 1, "genre": 1, "budget": 1, "detail": 1, "büro": 1, "garage": 1, "etage": 1, "dame": 1, "paris": 1, "kontakt": 1, "adresse": 1, "email": 1, "kamera": 1, "internet": 1, "handy": 1, "text": 1, "dialog": 1, "familie": 1, "foto": 1, "form": 1, "figur": 1, "plan": 1, "pause": 1, "party": 1, "sport": 1, "salat": 1, "dessert": 1, "bank": 1, "kino": 1, "metro": 1, "air": 1, "bar": 1, "tour": 1, "route": 1, "service": 1, "souvenir": 1, "kompliment": 1, "problem": 1, "terminal": 1, "tunnel": 1, "stil": 1, "ton": 1, "mode": 1, "ski": 1, "show": 1, "star": 1, "test": 1, "team": 1, "image": 1, "idee": 1, "lage": 1, "rat": 1, "sauce": 1, "soße": 1, "tasse": 1, "pur": 1, "tee": 1, "café": 1, "cafés": 1, "exposé": 1, "fiancé": 1, "fiancée": 1, "soufflé": 1, "dekolleté": 1, "püree": 1 };
function frToks(s){ return (String(s).toLowerCase().replace(/\*/g, "").match(/[a-zàâçéèêëîïôûùœäöüß]+/g) || []).filter(function(t){ return t.length > 1 || /[àâçéèêëîïôûùœ]/.test(t); }); }
function frTok(t){ if (/[äöüß]/.test(t) || DEFR[t]) return false; if (FRLEX[t] === 1) return true; if (/[àâçèêëîïôûùœ]/.test(t)) return true; return /é/.test(t) && !DEFR[t]; }
function frFrac(s){ var t = frToks(s); if (!t.length) return 0; var n = 0; t.forEach(function(w){ if (frTok(w)) n++; }); return n / t.length; }
function frFirst(s){ var t = frToks(s); return t.length > 0 && frTok(t[0]); }
function cleanFr(x){
  if (/^\s*(\[[^\]]*\]\s*)+$/.test(x)) return x;
  x = x.replace(/\s*\(([^()]*)\)/g, function(m, i){ return (frFrac(i) >= 0.5 || /[«»]/.test(i)) ? "" : m; });
  var eqCut = false;
  x = x.replace(/\s*=\s*(„[^“]*“|«[^»]*»|[^.;:!?\n()„«]+)/g, function(m, r){
    if (!(frFirst(r) || frFrac(r) >= 0.5)) return m;
    var segs = r.split(","), j = 0; while (j < segs.length && (frFirst(segs[j]) || frFrac(segs[j]) >= 0.5)) j++;
    eqCut = true; return j < segs.length ? "," + segs.slice(j).join(",") : ""; });
  if (eqCut) x = x.replace(/([.!?][“”])\.(?=\s|$)/g, "$1").replace(/([^\s(\[])\(/g, "$1 (");
  x = x.replace(/\s+[–—]\s+([^–—;.!?\n]+)/g, function(m, r){ return (frFirst(r) || frFrac(r) >= 0.6) ? "" : m; });
  var parts = x.split(/(?<=[.!?][“”"»]?)(?<!\bvs\.)\s+/), keep = parts.filter(function(q){
    var t = frToks(q); if (!t.length) return true;
    if (frFrac(q) >= 0.6) return false;
    var m, re = /[„«]([^“»]+)[“»]/g; while ((m = re.exec(q))) { if (m[1].replace(/[^a-zA-Zàâçéèêëîïôûùœäöüß]/g, "").length > 2 && frToks(m[1]).length && frFrac(m[1]) >= 0.5) return false; }
    return true; });
  if (keep.length === parts.length) return x.replace(/\s{2,}/g, " ");
  return keep.join(" ").replace(/\s{2,}/g, " ").trim();
}
function frItem(it){
  function bad(a){ var n = 0, f = 0; a.forEach(function(v){ v = P(v); if (typeof v === "string") { n++; if (frFrac(v) >= 0.6) f++; } }); return n > 0 && f / n >= 0.5; }
  if (it.k === "mc") return bad(it.o) || (typeof it.q === "string" && (frFrac(it.q) >= 0.6 || cleanFr(it.q).trim() === ""));
  if (it.k === "mat") return bad(it.p.map(function(x){ return x[1]; }));
  if (it.k === "gap") { var m = /\s*\(([^)]*)\)\s*$/.exec(it.s || ""); return !!m && frFrac(m[1]) >= 0.5 && (frToks(m[1]).length >= 2 || /[àâçéèêëîïôûùœ]/.test(m[1]) || /^\s*(boire|aller|faire|venir|dire|voir|savoir|pouvoir|vouloir|prendre|donner|parler|mettre|devoir|manger|dormir|partir|sortir|finir|choisir|acheter|vendre|payer|changer|réserver|postuler|attendre)\b/i.test(m[1])); }
  return false;
}
function isFr(c){ c = String(c).replace(/\*/g, ""); if (/[äöüß]/i.test(c)) return false; if (frFrac(c) >= 0.5) return true; return /[àâçéèêëîïôûùœ]/i.test(c) || FRW.test(c); }
function frCol(rows, i){ var n = 0, f = 0; rows.forEach(function(r){ var c = P(r[i]); if (typeof c === "string" && c.trim() && c.trim() !== "–") { n++; if (isFr(c)) f++; } }); return n >= 2 && f / n >= 0.6; }
function noGl(c){ return IMM ? String(c).replace(GLP, "") : c; }
var L = DE.L = function(de, fr, en){ return WZ.lang === "en" ? EN.ui2(de, fr, en) : I ? fr : de; };
var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var esc = function(s){ return String(s == null ? "" : immClean(s)).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
function P(x){ return Array.isArray(x) ? x[I] : x; }
function oth(x){ if (Array.isArray(x)) return x.map(oth); if (typeof x !== "string" || WZ.lang !== "de") return x; var parts = x.split(/(?<=[.!?])(?<!\bvs\.)\s+/), keep = parts.filter(function(p){ return !/s'appeler|chauffer|Französisch|französisch|franz\.|frz\.|[Ff]rançais|faux amis|«/.test(p); }); if (keep.length === parts.length) return x; return keep.join(" ").replace(/^\s*(Und|Et)\s*:\s*/, "").replace(/^\*\*[^*]+:\*\*\s*/, ""); }
/* Immersion (Deutsch gewählt): keine Hinweise auf andere Sprachen – feste Ersetzungen + Entfernen von Vergleichssätzen */
var IMMX = {
  "Sehen, schauen, blicken, starren, gucken – alle heißen „regarder“, aber jedes hat eine Farbe: sehen (neutral), schauen (aufmerksam), blicken (kurz, literarisch), starren (zu lang), gucken (umgangssprachlich).": "Sehen, schauen, blicken, starren, gucken – alle haben mit Augen zu tun, aber jedes hat eine Farbe: sehen (neutral), schauen (aufmerksam), blicken (kurz, literarisch), starren (zu lang), gucken (umgangssprachlich).",
"Wichtige Tagesangaben: aujourd'hui – demain – après-demain / hier – avant-hier.": "Wichtige Tagesangaben: heute – morgen – übermorgen / gestern – vorgestern.",
"wie französisch **è** (lang oder kurz)": "offenes e, lang oder kurz",
"wie in **peu / heure** – Lippen rund, Zunge bei „é“": "Lippen rund, Zunge wie bei „e“",
"wie französisch **u** (rue)": "Lippen rund, Zunge wie bei „i“",
"wie **aï** (ail)": "a + i zusammen (nein)",
"wie **oï**": "o + i zusammen (neu)",
"wie **aou**": "a + u zusammen (Haus)",
"hart, im Hals wie spanisch **j** (Bach)": "hart, im Hals (Bach)",
"wie französisch **ch**": "stimmloser Zischlaut (Schule)",
"stimmhaft wie französisch **z**": "stimmhaft, summend (Sonne)",
"stimmlos wie französisch **ss**": "stimmlos, scharf (Haus, Wasser)",
"wie französisch **v**": "stimmhaft, Lippen und Zähne (Wasser)",
"wie französisch **y** (yeux)": "weich, Zunge am Gaumen (ja)",
"hinten im Hals, weicher als im Französischen; am Silbenende fast wie „a“": "hinten im Hals, weich; am Silbenende fast wie „a“",
"wie französisch ch": "stimmloser Zischlaut (Schule)",
"wie französisch w (oui)": "Lippen und Zähne (wir)",
"wie französisch v": "stimmhaft, Lippen und Zähne (Wasser)",
"Achtung: **ie** ist ein langes „i“ (Bier = [bir]), **ei** ist „aï“ (nein = [naïn]). Viele Anfänger verwechseln das!": "Achtung: **ie** ist ein langes „i“ (Bier), **ei** klingt wie „a“ + „i“ (nein). Viele Anfänger verwechseln das!",
"„ie“ ist ein langes i. „ei“ wäre [aï].": "„ie“ ist ein langes i. „ei“ ist ein Doppellaut (a + i).",
"wie frz. *u* in *lune* (Lippen gerundet, Zunge wie bei i)": "Lippen gerundet, Zunge wie bei i",
"wie eu in peu": "Lippen gerundet, Zunge wie bei e",
"wie *eu* in *peur* (Lippen gerundet, Zunge wie bei e)": "Lippen gerundet, Zunge wie bei e",
"wie *aou*": "a + u zusammen",
"wie frz. *ch*": "stimmloser Zischlaut",
"stimmhaft wie frz. *z*": "stimmhaft, summend",
"stimmlos wie frz. *ss*": "stimmlos, scharf",
"wie frz. *v*": "stimmhaft, Lippen und Zähne",
"wie frz. *y* (in *yeux*)": "weich, Zunge am Gaumen",
"**ei** = [aï]; **eu / äu** = [oï]": "**ei** = a + i; **eu / äu** = o + i",
"Laute, Umlaute, ch/sch, r, Auslautverhärtung, Wort- und Satzakzent – für Französischsprachige.": "Laute, Umlaute, ch/sch, r, Auslautverhärtung, Wort- und Satzakzent.",
"Konsonanten, die für Französischsprachige schwierig sind": "Konsonanten, die oft schwierig sind",
"Typische Unterschiede zum Französischen": "Typische Muster",
"Achtung: **warten auf + Akk.** ≠ frz. attendre (ohne Präp.). **denken an + Akk.** ≠ penser à. **telefonieren mit + Dat.** ≠ téléphoner à. **fragen nach** ≠ demander (ohne Präp.). Lerne diese Fälle **als Block**.": "Achtung: **warten auf + Akk.**, **denken an + Akk.**, **telefonieren mit + Dat.**, **fragen nach + Dat.** – lerne diese Verben **als Block**.",
"Merke: Im Deutschen steht das **Verb immer an Position 2** im Hauptsatz und **am Ende** im Nebensatz. Das ist die **wichtigste Regel**, wenn du Französisch sprichst – die Wortstellung ist **ganz anders**.": "Merke: Im Deutschen steht das **Verb immer an Position 2** im Hauptsatz und **am Ende** im Nebensatz. Das ist die **wichtigste Regel** der Wortstellung.",
"**Eigentlich schon.** – En fait, oui.": "**Eigentlich schon.**",
"Wichtige Begriffe, wie sie in Lehrbüchern und Kursen vorkommen – mit französischer Entsprechung.": "Wichtige Begriffe, wie sie in Lehrbüchern und Kursen vorkommen.",
"Über 140 Ausdrücke, die man in Deutschland täglich hört – mit Bedeutung und französischer Entsprechung.": "Über 140 Ausdrücke, die man in Deutschland täglich hört – mit Bedeutung.",
"Über 70 bekannte deutsche Sprichwörter nach Themen – mit französischer Entsprechung.": "Über 70 bekannte deutsche Sprichwörter nach Themen.",
"Wer macht was? Bürgeramt, Ausländerbehörde, Finanzamt, Krankenkasse … mit Begriffen und französischen Entsprechungen.": "Wer macht was? Bürgeramt, Ausländerbehörde, Finanzamt, Krankenkasse … mit Begriffen.",
"Listen: reine Dativverben, Verben mit festen Präpositionen (warten auf, denken an …) mit Fall und Französisch.": "Listen: reine Dativverben, Verben mit festen Präpositionen (warten auf, denken an …) mit Fall.",
"Bedeutung / Französisch": "Bedeutung"
};
var IMMR = [
  [/, nicht im Genitiv wie im Französischen/, ""],
  [/ = bien que \/ même si/, ""],

  [/^(?=.*\b(quelques|plusieurs|certains|beaucoup|très|chaque|tous|peu)\b)[\p{L}' \/,\-.]+$/iu, "–"],
  [/ = beaucoup/, ""],
  [/^wie \*{0,2}aï\*{0,2}$/, "a + i zusammen"], [/^wie \*{0,2}oï\*{0,2}$/, "o + i zusammen"],
  [/, \*{0,2}nicht\*{0,2} im Genitiv wie im Französischen/, ""],

  [/Auf Französisch gibt es „tu“ und „vous“; auf Deutsch gibt es/, "Im Deutschen gibt es"],
  [/ im Englischen oder Französischen/, " in anderen Sprachen"],
  [/,? die nicht immer der französischen entspricht/, ""],
  [/^\[aï\]$/, "a + i"], [/^\[oï\]$/, "o + i"], [/^wie aï$/, "a + i zusammen"], [/^wie oï$/, "o + i zusammen"],
  [/Welches Wort klingt wie „aï“\?/, "Welches Wort hat den Doppellaut „ei“?"],
  [/^(un peu \/ quelques|beaucoup \/ peu( \(zählbar\)| \(unzählbar\))?|un peu de|un peu, donc|peu \/ beaucoup|Annäherung frz\.)$/, "–"],
  [/^Typische Fehler Französisch-Sprechender$/, "Typische Fehler"],
  [/^Falsche Freunde Deutsch – Französisch$/, "Falsche Freunde"],
  [/^frz\. J'ai (25 ans|froid) → /, ""]
];
var FRCMP = /(im|auf|vom|zum|zur|dem|aus dem|als im|wie im|anders als im|Unterschied zum|gegenüber dem) Französisch(en|e|es)?\b|[Ff]ranzösische[nrms]? (Entsprechung|Wort|Konstruktion|Witz|Wörter)|Französischsprachige[nrm]?|Französisch-Sprechender|frz\.|wie französisch|Französisch vs|Falle für Französisch|Vergleich zu Französisch|nicht (mit )?dem Französischen|im Französischen|auf Französisch gibt|aus dem Französischen|im Gegensatz zum Französischen|anders als im Französischen|Muttersprach-Vorteil|\bsavoir\b|\bconnaître\b|Auf Französisch|französische \d+|im Englischen/i;
function immClean(x){
  if (!IMM || typeof x !== "string") return x;
  if (Object.prototype.hasOwnProperty.call(IMMX, x)) return IMMX[x];
  IMMR.forEach(function(r){ x = x.replace(r[0], r[1]); });
  if (FRCMP.test(x)) {
    var parts = x.split(/(?<=[.!?][“”"»]?)(?<!\bvs\.)\s+/), keep = parts.filter(function(p){ return !FRCMP.test(p); });
    if (keep.length) x = keep.join(" ").replace(/^\s*(Und|Aber)\s*:\s*/, "");
  }
  return cleanFr(x);
}
function fmt(s){ return esc(P(s)).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*([^*\s][^*]*?)\*/g, "<i>$1</i>").replace(/\{\{(.+?)\}\}/g, "<mark>$1</mark>").replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»").replace(/\n/g, "<br>"); }
function plain(s){ return String(P(s) == null ? "" : P(s)).replace(/\*\*|\{\{|\}\}/g, ""); }

/* Bildwörter: Symbol zu einem Wort (Emoji oder Farbpunkt) */
function oPic(txt){
  var M = window.OEMO; if (!M) return "";
  var parts = String(plain(txt)).split(/\s*\/\s*|,\s+(?=(?:der|die|das|le|la|les|un|une)\b)/i), out = [];
  parts.forEach(function(p){
    var w = p.replace(/\(.*?\)/g, " ").replace(/^(der|die|das|den|dem|ein|eine|le|la|les|l'|l’|un|une|des|du|de la|de l'|d')\s*/i, "").replace(/[.!?]/g, "").trim().toLowerCase();
    if (!w) return; var c = w.split(/,/)[0].trim(), cand = [c], ws = c.split(/\s+/);
    [c].concat(ws.length > 1 ? [ws[ws.length - 1], ws[0]] : []).forEach(function(x){ cand.push(x); ["n", "en", "e", "s", "er", "es", "x"].forEach(function(sf){ if (x.length > sf.length + 2 && x.slice(-sf.length) === sf) cand.push(x.slice(0, -sf.length)); }); });
    for (var i = 0; i < cand.length; i++) { var e = M[cand[i]]; if (e) { if (out.indexOf(e) < 0) out.push(e); return; } }
  });
  return out.slice(0, 3).map(function(e){ return e.charAt(0) === "#" ? '<span class="cdot" style="background:' + e + '"></span>' : '<span class="pe">' + e + '</span>'; }).join("");
}
/* Name des echten Bildes zu einem Wort (siehe kursbilder.js) */
function kbA(w){ var f = window.KB ? KB.f("de", curL ? curL.id : "", plain(w)) : ""; return f ? ' data-kb="' + f + '"' : ""; }
function norm(s){ return String(s).toLowerCase().replace(/ß/g, "ss").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/[.,;:!?„“"'’]/g, "").replace(/\s+/g, " ").trim(); }
function fold(s){ return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss"); }
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* ---------- Bausteine für Inhalte ---------- */
DE.p = function(de, fr){ return { t: "p", x: [de, fr] }; };
DE.h = function(de, fr){ return { t: "h", x: [de, fr] }; };
DE.tip = function(de, fr){ return { t: "tip", x: [de, fr] }; };
DE.warn = function(de, fr){ return { t: "warn", x: [de, fr] }; };
DE.ul = function(items){ return { t: "ul", r: items }; };
DE.tb = function(head, rows, note){ return { t: "tb", h: head, r: rows, n: note }; };
DE.ex = function(rows){ return { t: "ex", r: rows }; };
DE.voc = function(title, rows){ return { t: "voc", x: title, r: rows }; };
DE.dlg = function(title, lines){ return { t: "dlg", x: title, r: lines }; };
/* q3: der Satz in der Kurssprache mit der Lücke – er steht immer da, die Übersetzung nur klein darunter */
DE.mc = function(q, o, a, e){ var it = { k: "mc", q: q, o: o, a: a, e: e }, z = Array.isArray(q) && typeof q[1] === "string" ? (/___/.test(q[0]) && q[0] !== q[1] ? q[0] : null) : null; if (z) it.q3 = function(){ return z; }; return it; };
DE.gap = function(s, a, e){ return { k: "gap", s: s, a: [].concat(a), e: e }; };
DE.ord = function(w, a, e){ return { k: "ord", w: w, a: [].concat(a), e: e }; };
DE.mat = function(pairs){ return { k: "mat", p: pairs }; };
DE.xg = function(de, fr, items){ return { t: [de, fr], i: items }; };
DE.story = function(title, paras, teaser){ return { t: "story", x: title, r: paras, z: teaser }; };
DE.gl = function(title, rows){ return { t: "gl", x: title, r: rows }; };
DE.tf = function(q, ok, e){ return { k: "mc", q: q, o: [["richtig", "vrai"], ["falsch", "faux"]], a: ok ? 0 : 1, e: e }; };
DE.gc = function(s, a, e){ return { k: "gap", s: s, a: [].concat(a), e: e, c: 1 }; };
DE.gn = function(s, a, e){ return { k: "gap", n: 1, s: s, a: [].concat(a), e: e }; };
DE.krass = function(items){ return { t: "krass", r: items }; };
DE.tief = function(title, items){ return { t: "tief", x: title, r: items }; };
DE.lz = function(items){ return { t: "lz", r: items }; };
DE.bild = function(title, svg, cap, after, off){ return { t: "bild", x: title, svg: svg, c: cap, after: after, off: off }; };
DE.fehler = function(title, rows){ return { t: "fehler", x: title, r: rows }; };
DE.box = function(title, items){ return { t: "box", x: title, r: items }; };
DE.hoer = function(text, q, o, a, e){ return { k: "hoer", s: text, q: q, o: o, a: a, e: e }; };
DE.sort = function(cats, words, e){ return { k: "sort", c: cats, w: words, e: e }; };
DE.diktat = function(text, e){ return { k: "diktat", s: text, e: e }; };
/* Bestehende Lektion in der Tiefe erweitern: neue Blöcke kommen vor „Krass“/„Tief“, neue Übungsgruppen vor die Profi-Aufgaben. */
DE.extend = function(id, add){ EN.tr(add);
  var l = DE.lessons.filter(function(x){ return x.id === id && !x.locked; })[0]; if (!l) return;
  if (add.b && add.b.length) { l.b = l.b || []; var pos = add.b.filter(function(b){ return b.after; }); add = { b: add.b.filter(function(b){ return !b.after; }), x: add.x, v: add.v };
    pos.forEach(function(p){ if (l.b.some(function(q){ return q.t === "bild" && q.svg === p.svg; })) return; var k = -1; l.b.forEach(function(b, j){ if (k < 0 && b.t !== "bild" && b.t !== "story" && b.t !== "lz" && JSON.stringify(b).indexOf(p.after) > -1) k = j; }); if (k < 0) { var kk = -1; l.b.forEach(function(b, j){ if (kk < 0 && (b.t === "krass" || b.t === "tief")) kk = j; }); k = (kk < 0 ? l.b.length : kk) - 1; } l.b.splice(k + 1 + (p.off || 0), 0, p); }); }
  if (add.b && add.b.length) { l.b = l.b || []; var at = -1; l.b.forEach(function(b, k){ if (at < 0 && (b.t === "krass" || b.t === "tief")) at = k; }); if (at < 0) at = l.b.length; l.b.splice.apply(l.b, [at, 0].concat(add.b)); }
  if (add.x && add.x.length) { l.x = l.x || []; var last = l.x[l.x.length - 1], pro = last && /🔥/.test(String(last.t && last.t[0] || "")); if (pro) l.x.splice.apply(l.x, [l.x.length - 1, 0].concat(add.x)); else l.x = l.x.concat(add.x); }
  if (add.v && add.v.length) { l.b = l.b || []; var vi = -1; l.b.forEach(function(b, k){ if (b.t === "voc" && b.x === add.v[0].x) vi = k; }); if (vi > -1) l.b[vi].r = l.b[vi].r.concat(add.v[0].r); else { var at2 = -1; l.b.forEach(function(b, k){ if (at2 < 0 && (b.t === "krass" || b.t === "tief")) at2 = k; }); if (at2 < 0) at2 = l.b.length; l.b.splice.apply(l.b, [at2, 0].concat(add.v)); } }
};
DE.add = function(l){ EN.tr(l); var i = -1; DE.lessons.forEach(function(x, k){ if (x.id === l.id && x.locked) i = k; }); if (i > -1) DE.lessons[i] = l; else DE.lessons.push(l); };

var LV = DE.LV = [
  ["A1", ["Anfänger", "Débutant"], ["Erste Schritte: Aussprache, Vorstellen, Alltag, einfache Sätze.", "Premiers pas : prononciation, se présenter, vie quotidienne, phrases simples."], "#2f9e44"],
  ["A2", ["Grundlagen", "Élémentaire"], ["Vergangenheit, Dativ, Nebensätze, Reisen und Arbeit.", "Passé, datif, subordonnées, voyages et travail."], "#1c7ed6"],
  ["B1", ["Mittelstufe", "Intermédiaire"], ["Relativsätze, Passiv, Konjunktiv II, Meinungen und Texte.", "Relatives, passif, subjonctif II, opinions et textes."], "#f08c00"],
  ["B2", ["Gute Mittelstufe", "Intermédiaire supérieur"], ["Konnektoren, indirekte Rede, Nominalisierung, Argumentieren.", "Connecteurs, discours indirect, nominalisation, argumentation."], "#e8590c"],
  ["C1", ["Fortgeschritten", "Avancé"], ["Stil, Register, feine Unterschiede, Rechtschreibung, Redewendungen.", "Style, registre, nuances, orthographe, expressions idiomatiques."], "#862e9c"],
  ["G", ["Grammatik komplett", "Grammaire complète"], ["Die ganze deutsche Grammatik auf einen Blick – unabhängig vom Niveau, vom Satzbau bis zu Funktionsverbgefügen.", "Toute la grammaire allemande en un coup d'œil – quel que soit le niveau, de la syntaxe aux Funktionsverbgefüge."], "#d6336c"],
  ["R", ["Nachschlagen", "Référence"], ["Tabellen und Listen zum schnellen Nachschlagen – auch für Muttersprachler.", "Tableaux et listes pour consulter rapidement – aussi pour les germanophones."], "#0ca5a5"]
];
EN.tr(LV);
function lvInfo(k){ return LV.filter(function(x){ return x[0] === k; })[0]; }

/* ---------- Fortschritt ---------- */
var prog = {};
try { prog = JSON.parse(localStorage.getItem("de-prog") || "{}") || {}; } catch(e){ prog = {}; }
function save(){ try { localStorage.setItem("de-prog", JSON.stringify(prog)); } catch(e){} }
function isRef(k){ return k === "R" || k === "G"; }
function lessonsOf(k){ return DE.lessons.filter(function(l){ return l.lv === k && !(IMM && l.id === "r-ff"); }); }
function byId(id){ return DE.lessons.filter(function(l){ return l.id === id; })[0]; }

/* ---------- Vorlesen ---------- */
var synth = window.speechSynthesis, voice = null;
function pickVoice(){ if (!synth) return; var v = synth.getVoices().filter(function(x){ return /^de/i.test(x.lang); }); voice = v.filter(function(x){ return /de-DE/i.test(x.lang); })[0] || v[0] || null; }
if (synth) { pickVoice(); if (synth.addEventListener) synth.addEventListener("voiceschanged", pickVoice); }
function say(txt){
  if (!synth) return;
  try { synth.cancel(); var u = new SpeechSynthesisUtterance(plain(txt)); u.lang = "de-DE"; if (voice) u.voice = voice; u.rate = .88; synth.speak(u); } catch(e){}
}
document.documentElement.classList.add("ui-" + (WZ.lang || "de"));
if (window.EN && EN.addUi) EN.addUi({ "wann?": "when?", "warum?": "why?", "wie?": "how?", "wo? wohin?": "where?" });
/* Übersetzungen für Beispielsätze in Tabellen: Schlüssel = Satz ohne Fettdruck */
DE.TT = {}; DE.tt = function(o){ for (var k in o) DE.TT[k] = o[k]; };
function ttr(c){ if (!I || typeof c !== "string") return ""; var v = DE.TT[EN.h(c.replace(/\*\*|\{\{|\}\}/g, "").trim(), "tt")]; return v ? '<span class="tr">' + fmt(v[WZ.lang === "fr" ? 0 : 1]) + '</span>' : ""; }
/* Beispiele an das Ende eines Abschnitts setzen (Überschrift = deutscher Text) */
DE.nach = function(id, head, bl){ var l = DE.lessons.filter(function(x){ return x.id === id && !x.locked; })[0]; if (!l || !l.b) return; var k = -1; l.b.forEach(function(b, j){ if (k < 0 && b.t === "h" && (Array.isArray(b.x) ? b.x[0] : b.x).replace(/\*/g, "") === head) k = j; }); if (k < 0) { if (window.console) console.warn("nach?", id, head); return; } k++; while (k < l.b.length && !/^(h|krass|tief|lz|fehler)$/.test(l.b[k].t)) k++; l.b.splice(k, 0, bl); };
var HLON = true; try { HLON = localStorage.getItem("de_hl") !== "0"; } catch(e){} document.documentElement.classList.toggle("nohl", !HLON);
var SAYON = false; try { SAYON = localStorage.getItem("de_say") === "1"; } catch(e){}
function sayBtn(txt){ return (synth && SAYON) ? ' <button type="button" class="say" data-s="' + esc(plain(txt)) + '" aria-label="' + L("Vorlesen", "Écouter") + '">🔊</button>' : ""; }


/* ---------- Buch: Bildtafel zur Geschichte ---------- */
var CAST = {
  "Oratio": { skin: "#8a5a3c", hair: "#1c1410", hs: "short", shirt: "#2f5fd0" },
  "Lina": { skin: "#f2cfae", hair: "#7a4a2a", hs: "long", shirt: "#d9455f" },
  "Tom": { skin: "#f0c8a0", hair: "#d9b44a", hs: "short", shirt: "#3a9a5b" },
  "Mia": { skin: "#e9bd96", hair: "#231a14", hs: "bob", shirt: "#f2b705" },
  "Berger": { skin: "#ecc9ab", hair: "#e9e9e9", hs: "bald", shirt: "#7a5a3a", glasses: 1 },
  "Falk": { skin: "#efcfb0", hair: "#8d8d92", hs: "short", shirt: "#33363d", tie: 1 }
};
var GEN = [{ skin: "#f0c8a0", hair: "#5a3a22", hs: "short", shirt: "#6d4fc2" }, { skin: "#e6b98f", hair: "#2a1d16", hs: "long", shirt: "#2c9aa8" }, { skin: "#f2cfae", hair: "#b5532a", hs: "bob", shirt: "#e0762d" }];
function bust(x, c, name){
  var s = '';
  if (c.hs === "long") s += '<path d="M' + (x - 34) + ',196 Q' + (x - 36) + ',150 ' + x + ',152 Q' + (x + 36) + ',150 ' + (x + 34) + ',196 L' + (x + 38) + ',250 L' + (x - 38) + ',250Z" fill="' + c.hair + '"/>';
  s += '<path d="M' + (x - 50) + ',300 Q' + (x - 50) + ',240 ' + x + ',234 Q' + (x + 50) + ',240 ' + (x + 50) + ',300Z" fill="' + c.shirt + '"/>';
  if (c.tie) s += '<path d="M' + (x - 5) + ',236 L' + (x + 5) + ',236 L' + (x + 7) + ',276 L' + x + ',284 L' + (x - 7) + ',276Z" fill="#b8323a"/>';
  s += '<rect x="' + (x - 9) + '" y="214" width="18" height="24" rx="6" fill="' + c.skin + '"/><circle cx="' + x + '" cy="192" r="30" fill="' + c.skin + '"/>';
  if (c.hs === "short") s += '<path d="M' + (x - 31) + ',190 Q' + (x - 34) + ',156 ' + x + ',157 Q' + (x + 34) + ',156 ' + (x + 31) + ',190 Q' + (x + 20) + ',172 ' + x + ',175 Q' + (x - 20) + ',172 ' + (x - 31) + ',190Z" fill="' + c.hair + '"/>';
  if (c.hs === "long") s += '<path d="M' + (x - 31) + ',190 Q' + (x - 33) + ',156 ' + x + ',157 Q' + (x + 33) + ',156 ' + (x + 31) + ',190 Q' + (x + 6) + ',170 ' + (x - 31) + ',190Z" fill="' + c.hair + '"/>';
  if (c.hs === "bob") s += '<path d="M' + (x - 34) + ',204 Q' + (x - 38) + ',152 ' + x + ',153 Q' + (x + 38) + ',152 ' + (x + 34) + ',204 L' + (x + 28) + ',204 Q' + (x + 26) + ',172 ' + x + ',172 Q' + (x - 26) + ',172 ' + (x - 28) + ',204Z" fill="' + c.hair + '"/>';
  if (c.hs === "bald") s += '<path d="M' + (x - 31) + ',192 Q' + (x - 33) + ',172 ' + (x - 24) + ',170 L' + (x - 28) + ',192Z M' + (x + 31) + ',192 Q' + (x + 33) + ',172 ' + (x + 24) + ',170 L' + (x + 28) + ',192Z" fill="' + c.hair + '"/>';
  s += '<circle cx="' + (x - 10) + '" cy="193" r="2.8" fill="#2a2118"/><circle cx="' + (x + 10) + '" cy="193" r="2.8" fill="#2a2118"/><path d="M' + (x - 8) + ',205 Q' + x + ',213 ' + (x + 8) + ',205" stroke="#2a2118" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if (c.glasses) s += '<circle cx="' + (x - 10) + '" cy="193" r="8" fill="none" stroke="#2a2118" stroke-width="1.8"/><circle cx="' + (x + 10) + '" cy="193" r="8" fill="none" stroke="#2a2118" stroke-width="1.8"/><path d="M' + (x - 2) + ',193 L' + (x + 2) + ',193" stroke="#2a2118" stroke-width="1.8"/>';
  s += '<rect x="' + (x - 34) + '" y="272" width="68" height="20" rx="10" fill="rgba(20,16,12,.72)"/><text x="' + x + '" y="286" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff" font-family="Georgia,serif">' + esc(name) + '</text>';
  return s;
}
function backdrop(k){
  var g = '<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd9f5"/><stop offset="1" stop-color="#fbe9cc"/></linearGradient></defs>';
  switch (k) {
    case "keller": return '<rect width="400" height="300" fill="#2f2a27"/><rect x="20" y="40" width="130" height="10" fill="#6b5236"/><rect x="20" y="95" width="130" height="10" fill="#6b5236"/><rect x="34" y="14" width="30" height="26" rx="3" fill="#a66a3a"/><rect x="74" y="64" width="40" height="30" rx="3" fill="#3a7a8a"/><rect x="250" y="70" width="120" height="70" rx="6" fill="#7a2f2a"/><circle cx="285" cy="105" r="22" fill="#e8c26a"/><circle cx="335" cy="105" r="14" fill="#e8c26a"/><circle cx="200" cy="38" r="46" fill="#ffd36a" opacity=".16"/><circle cx="200" cy="30" r="9" fill="#ffd36a"/><rect x="0" y="262" width="400" height="38" fill="#1d1916"/>';
    case "cafe": return '<rect width="400" height="300" fill="#efd5ad"/><rect x="40" y="28" width="150" height="120" rx="6" fill="#bfe0f2"/><path d="M30,28 L200,28 L190,12 L40,12Z" fill="#b8453a"/><rect x="250" y="40" width="110" height="80" rx="4" fill="#8a5a3c"/><circle cx="305" cy="80" r="26" fill="#f6e3bd"/><rect x="0" y="236" width="400" height="64" fill="#a8774a"/><ellipse cx="320" cy="238" rx="60" ry="8" fill="#5b3b24"/><circle cx="305" cy="228" r="8" fill="#fff"/>';
    case "markt": return g + '<rect width="400" height="300" fill="url(#sk)"/><path d="M20,70 Q70,40 120,70 Q170,40 220,70 L220,110 L20,110Z" fill="#e0762d"/><path d="M200,60 Q250,30 300,60 Q350,30 390,60 L390,100 L200,100Z" fill="#3a9a5b"/><circle cx="50" cy="150" r="14" fill="#d9453a"/><circle cx="82" cy="152" r="14" fill="#e9a82d"/><circle cx="114" cy="150" r="14" fill="#6bb04a"/><circle cx="260" cy="146" r="14" fill="#d9453a"/><circle cx="292" cy="148" r="14" fill="#e9a82d"/><rect x="0" y="250" width="400" height="50" fill="#a89f8d"/>';
    case "zug": return g + '<rect width="400" height="300" fill="url(#sk)"/><rect x="0" y="120" width="330" height="90" rx="12" fill="#c9302c"/><rect x="0" y="140" width="330" height="8" fill="#f4f4f4"/><rect x="24" y="152" width="40" height="30" rx="4" fill="#cfe7f7"/><rect x="84" y="152" width="40" height="30" rx="4" fill="#cfe7f7"/><rect x="144" y="152" width="40" height="30" rx="4" fill="#cfe7f7"/><rect x="204" y="152" width="40" height="30" rx="4" fill="#cfe7f7"/><circle cx="60" cy="214" r="12" fill="#333"/><circle cx="270" cy="214" r="12" fill="#333"/><rect x="0" y="236" width="400" height="64" fill="#8c8a85"/><rect x="0" y="236" width="400" height="6" fill="#f2b705"/>';
    case "kueche": return '<rect width="400" height="300" fill="#f4ecd8"/><rect x="20" y="30" width="140" height="70" rx="4" fill="#7ea3c4"/><rect x="180" y="30" width="100" height="70" rx="4" fill="#7ea3c4"/><rect x="0" y="190" width="400" height="110" fill="#c9b690"/><rect x="290" y="130" width="90" height="60" rx="6" fill="#9a9a9a"/><ellipse cx="335" cy="130" rx="40" ry="8" fill="#6d6d6d"/><circle cx="60" cy="168" r="18" fill="#d9453a"/>';
    case "buero": return '<rect width="400" height="300" fill="#e3e9ef"/><rect x="230" y="20" width="150" height="110" rx="4" fill="#bfe0f2"/><rect x="40" y="110" width="150" height="90" rx="6" fill="#2d3640"/><rect x="48" y="118" width="134" height="72" fill="#6fb3e0"/><rect x="100" y="200" width="30" height="20" fill="#2d3640"/><rect x="0" y="236" width="400" height="64" fill="#8a6f52"/>';
    case "arzt": return '<rect width="400" height="300" fill="#f4fafb"/><rect x="165" y="30" width="70" height="70" rx="12" fill="#2f9e6b"/><rect x="190" y="42" width="20" height="46" fill="#fff"/><rect x="177" y="55" width="46" height="20" fill="#fff"/><rect x="0" y="236" width="400" height="64" fill="#cfd9db"/>';
    case "see": return g + '<rect width="400" height="300" fill="url(#sk)"/><circle cx="320" cy="60" r="28" fill="#ffd36a"/><path d="M0,170 L90,110 L170,170Z" fill="#7a8fa6"/><path d="M110,170 L220,90 L330,170Z" fill="#6a7f96"/><rect y="170" width="400" height="130" fill="#4a90c0"/><circle cx="60" cy="150" r="26" fill="#3a8a4a"/><rect x="56" y="150" width="8" height="40" fill="#6b4a2a"/>';
    case "wohn": return '<rect width="400" height="300" fill="#f1e6d3"/><rect x="40" y="30" width="120" height="110" rx="4" fill="#bfe0f2"/><rect x="98" y="30" width="4" height="110" fill="#8a6f52"/><rect x="230" y="150" width="150" height="70" rx="14" fill="#6d8fb5"/><rect x="224" y="130" width="22" height="90" rx="10" fill="#5a7ba0"/><rect x="200" y="40" width="8" height="90" fill="#8a6f52"/><path d="M180,40 L228,40 L218,70 L190,70Z" fill="#f2b705"/><rect x="0" y="236" width="400" height="64" fill="#b08a5e"/>';
    default: return g + '<rect width="400" height="300" fill="url(#sk)"/><rect x="90" y="70" width="48" height="140" fill="#d8c3a0"/><rect x="262" y="70" width="48" height="140" fill="#d8c3a0"/><path d="M84,74 Q114,10 144,74Z" fill="#3f8f6a"/><path d="M256,74 Q286,10 316,74Z" fill="#3f8f6a"/><rect x="20" y="150" width="60" height="70" fill="#e6d9bf"/><rect x="320" y="140" width="60" height="80" fill="#eadfca"/><rect x="0" y="236" width="400" height="64" fill="#9c9486"/>';
  }
}
function scene(title, paras){
  // Ort und Personen nur nach ganzen Wörtern suchen ("Automaten" ist nicht Tom); der Ort mit den meisten Treffern gewinnt, der Titel zählt fünffach.
  var ti = plain(String(title)).toLowerCase(), t = paras.map(function(r){ return plain(r[0]); }).join(" ").toLowerCase();
  var ORTE = [
    ["keller", /(^|[^a-zà-ÿœß])(?:keller[a-zà-ÿœß]*|werkstatt[a-zà-ÿœß]*|werkbank|lötkolben[a-zà-ÿœß]*|platine[a-zà-ÿœß]*|archiv[a-zà-ÿœß]*)(?![a-zà-ÿœß])/g],
    ["cafe", /(^|[^a-zà-ÿœß])(?:cafés?|cafe|restaurants?|kellner[a-zà-ÿœß]*|biergarten[a-zà-ÿœß]*|wirtshaus[a-zà-ÿœß]*|gasthaus[a-zà-ÿœß]*|speisekarte[a-zà-ÿœß]*)(?![a-zà-ÿœß])/g],
    ["markt", /(^|[^a-zà-ÿœß])(?:supermarkt[a-zà-ÿœß]*|markt|märkte|viktualienmarkt[a-zà-ÿœß]*|marktst[a-zà-ÿœß]+|flohmarkt[a-zà-ÿœß]*|bäcker[a-zà-ÿœß]*|kaufhaus[a-zà-ÿœß]*|laden|kasse|pfandautomat[a-zà-ÿœß]*|einkauf[a-zà-ÿœß]*)(?![a-zà-ÿœß])/g],
    ["zug", /(^|[^a-zà-ÿœß])(?:zug|züge|zügen|ice|bahnhof[a-zà-ÿœß]*|hauptbahnhof[a-zà-ÿœß]*|bahnsteig[a-zà-ÿœß]*|gleis[a-zà-ÿœß]*|s-bahn[a-zà-ÿœß]*|u-bahn[a-zà-ÿœß]*|abteil|schaffner[a-zà-ÿœß]*|regionalbahn[a-zà-ÿœß]*)(?![a-zà-ÿœß])/g],
    ["kueche", /(^|[^a-zà-ÿœß])(?:küche[a-zà-ÿœß]*|wg-küche[a-zà-ÿœß]*|wg|herd|kocht|kochen|frühstück[a-zà-ÿœß]*)(?![a-zà-ÿœß])/g],
    ["buero", /(^|[^a-zà-ÿœß])(?:büro[a-zà-ÿœß]*|chef[a-zà-ÿœß]*|bewerbung[a-zà-ÿœß]*|vorstellungsgespräch[a-zà-ÿœß]*|besprechung[a-zà-ÿœß]*|homeoffice|firma|kolleg[a-zà-ÿœß]+|bürgerbüro[a-zà-ÿœß]*|amt|formular[a-zà-ÿœß]*|konferenz[a-zà-ÿœß]*)(?![a-zà-ÿœß])/g],
    ["arzt", /(^|[^a-zà-ÿœß])(?:arzt[a-zà-ÿœß]*|ärzt[a-zà-ÿœß]+|praxis|apothek[a-zà-ÿœß]+|fieber[a-zà-ÿœß]*|krankenhaus[a-zà-ÿœß]*|klinik[a-zà-ÿœß]*|wartezimmer[a-zà-ÿœß]*|rezept)(?![a-zà-ÿœß])/g],
    ["see", /(^|[^a-zà-ÿœß])(?:see|sees|seeufer|starnberger|park|parks|garten|isar[a-zà-ÿœß]*|ufer|ausflug[a-zà-ÿœß]*|berg|berge|bergen|wander[a-zà-ÿœß]*|wiese[a-zà-ÿœß]*)(?![a-zà-ÿœß])/g],
    ["wohn", /(^|[^a-zà-ÿœß])(?:wohnung[a-zà-ÿœß]*|zimmer[a-zà-ÿœß]*|wohnzimmer[a-zà-ÿœß]*|möbel[a-zà-ÿœß]*|sofa[a-zà-ÿœß]*|umzug[a-zà-ÿœß]*|umzugs[a-zà-ÿœß]+|treppenhaus[a-zà-ÿœß]*|vermieter[a-zà-ÿœß]*|miete|karton[a-zà-ÿœß]*)(?![a-zà-ÿœß])/g]
  ];
  function zahl(re, s){ return (s.match(re) || []).length; }
  var k = "muc", best = 1;
  ORTE.forEach(function(o){ var z = 5 * zahl(o[1], ti) + zahl(o[1], t); if (z > best) { best = z; k = o[0]; } });
  var names = ["Oratio", "Lina", "Tom", "Mia", "Berger", "Falk"];
  var n0 = names.map(function(n){ return [n, zahl(new RegExp("(^|[^a-zà-ÿœß])" + n.toLowerCase() + "s?(?![a-zà-ÿœß])", "g"), t)]; }).filter(function(x){ return x[1]; });
  var top3 = n0.slice().sort(function(a, b){ return b[1] - a[1]; }).slice(0, 3);
  var found = n0.filter(function(x){ return top3.indexOf(x) > -1; }).map(function(x){ return x[0]; });
  if (!found.length) found = ["Oratio"];
  var xs = found.length === 1 ? [200] : found.length === 2 ? [130, 270] : [90, 200, 310];
  var svg = '<svg viewBox="0 0 400 300" role="img" aria-label="' + esc(plain(title)) + '" preserveAspectRatio="xMidYMid slice">' + backdrop(k) + found.map(function(n, i){ return bust(xs[i], CAST[n], n === "Berger" ? "Herr Berger" : n === "Falk" ? "Herr Falk" : n); }).join("") + '</svg>';
  return svg;
}
function storyHtml(b){
  var n = DE.lessons.filter(function(l){ return !isRef(l.lv) && (l.b || []).some(function(x){ return x.t === "story"; }); }).indexOf(curL) + 1;
  var fl = n ? '<div class="sf">' + L("Oratio in München", "Oratio à Munich") + ' · ' + L("Folge", "Épisode") + ' ' + n + '</div>' : "";
  return '<figure class="story"><div class="stx">' + fl + (b.x ? '<h4>' + fmt(b.x) + '</h4>' : "") + b.r.map(function(r){ return '<p><span class="de">' + fmt(r[0]) + '</span>' + sayBtn(r[0]) + (I && r[1] ? '<span class="tr">' + fmt(r[1]) + '</span>' : "") + '</p>'; }).join("") + (b.z ? '<p class="tz">' + fmt(b.z) + '</p>' : "") + '</div><div class="pic" data-st="de-' + (curL ? curL.id : "") + '">' + scene(b.x || "", b.r) + '</div></figure>';
}

var curL = null;
/* ---------- Lektion darstellen ---------- */
function renderBlock(b){
  switch (b.t) {
    case "p": return '<p>' + fmt(b.x) + '</p>';
    case "h": return '<h3>' + fmt(b.x) + '</h3>';
    case "tip": return '<div class="note tip"><span>💡</span><div>' + fmt(oth(b.x)) + '</div></div>';
    case "warn": return '<div class="note warn"><span>⚠️</span><div>' + fmt(oth(b.x)) + '</div></div>';
    case "ul": return '<ul class="ul">' + b.r.map(function(x){ return '<li>' + fmt(x) + '</li>'; }).join("") + '</ul>';
    case "tb": var tbh = b.h.map(function(c){ return noGl(P(c)); }), keep = tbh.map(function(c, i){ return !(IMM && (GLH.test(String(c).replace(/\*/g, "").trim()) || frCol(b.r, i))); });
      if (IMM && !keep.some(Boolean)) keep = keep.map(function(){ return true; });
      if (IMM) { var rws = b.r.filter(function(r){ var n = 0, f = 0; r.forEach(function(c){ c = P(c); if (typeof c === "string" && c.trim() && c.trim() !== "–") { n++; if (frFrac(c) >= 0.5) f++; } }); return !(n >= 3 && f / n >= 0.5); }); if (rws.length && rws.length < b.r.length) b = { t: b.t, h: b.h, r: rws, n: b.n }; }
      return '<div class="tw"><table class="dt c' + keep.filter(Boolean).length + '"><thead><tr>' + b.h.map(function(c, i){ return keep[i] ? '<th>' + fmt(noGl(P(c))) + '</th>' : ""; }).join("") + '</tr></thead><tbody>' + b.r.map(function(r){ return '<tr>' + r.map(function(c, i){ return keep[i] === false ? "" : '<td>' + fmt(noGl(P(c))) + ttr(P(c)) + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table></div>' + (b.n ? '<p class="cap">' + fmt(b.n) + '</p>' : "");
    case "ex": return '<ul class="exl">' + b.r.map(function(r){ return '<li><div><span class="de">' + fmt(r[0]) + '</span>' + sayBtn(r[0]) + (I && r[1] ? '<span class="tr">' + fmt(r[1]) + '</span>' : "") + (r[2] ? '<span class="nt">' + fmt(r[2]) + '</span>' : "") + '</div></li>'; }).join("") + '</ul>';
    case "tk": var TKN = { te: L("wann?", "quand ?"), ka: L("warum?", "pourquoi ?"), mo: L("wie?", "comment ?"), lo: L("wo? wohin?", "où ?") };
      return '<div class="tkb">' + b.r.map(function(r){ var s = r[0].replace(/\[(te|ka|mo|lo):([^\]]+)\]/g, "$2"); return '<div class="tkz"><div class="tks">' + esc(r[0]).replace(/\[(te|ka|mo|lo):([^\]]+)\]/g, function(m, k, w){ return '<span class="tk ' + k + '"><b>' + w + '</b><small>' + TKN[k] + '</small></span>'; }) + sayBtn(s) + '</div>' + (I ? '<span class="tr">' + esc(r[WZ.lang === "en" ? 2 : 1]) + '</span>' : "") + '</div>'; }).join("") + '</div>';
    case "story": return storyHtml(b);
    case "krass": return '<aside class="krass"><div class="kh">🤯 ' + L("Krass!", "Dingue !") + '</div>' + b.r.map(function(r){ return '<p>' + fmt(r) + '</p>'; }).join("") + '</aside>';
    case "bild": return '<figure class="bild"><div class="bh">' + fmt(Array.isArray(b.x) ? L(b.x[0], b.x[1], b.x[1]) : b.x) + '</div>' + (typeof b.svg === "function" ? b.svg() : b.svg) + (b.c ? '<figcaption>' + fmt(Array.isArray(b.c) ? L(b.c[0], b.c[1], b.c[1]) : b.c) + '</figcaption>' : "") + '</figure>';
    case "lz": return '<aside class="lzb"><div class="lzh">🎯 ' + L("Das kannst du danach", "Tu sauras ensuite") + '</div><ul>' + b.r.map(function(r){ return '<li>' + fmt(r) + '</li>'; }).join("") + '</ul></aside>';
    case "box": return '<aside class="rbox"><div class="rh">💬 ' + fmt(b.x) + '</div><ul>' + b.r.map(function(r){ var t = P(r); if (IMM && typeof t === "string") { t = t.replace(/^(\*\*[^*]+\*\*)\s+[–—-]\s+.*$/, "$1"); var mm = /^(.+?)\s+[–—-]\s+(.+)$/.exec(t); if (mm && isFr(mm[2]) && !isFr(mm[1])) t = mm[1]; } return '<li>' + fmt(t) + '</li>'; }).join("") + '</ul></aside>';
    case "fehler": var FR_ = /Französisch|französisch|\bfrz\.|[Ff]rançais|French/, fr_rows = b.r.filter(function(r){ return WZ.lang === "fr" || !FR_.test(JSON.stringify(r)); }); if (!fr_rows.length) return ""; b = { t: b.t, x: b.x, r: fr_rows }; return '<section class="fhl"><div class="fh">🛠 ' + fmt(b.x) + '</div><div class="tw"><table class="dt"><thead><tr><th>✗</th><th>✓</th><th>' + L("Warum?", "Pourquoi ?") + '</th></tr></thead><tbody>' + b.r.map(function(r){ return '<tr><td class="bad">' + fmt(r[0]) + '</td><td class="good">' + fmt(r[1]) + '</td><td>' + fmt(r[2]) + '</td></tr>'; }).join("") + '</tbody></table></div></section>';
    case "fehlerEn": return '<section class="fhl"><div class="fh">🛠 Typical mistakes of English speakers</div><div class="tw"><table class="dt"><thead><tr><th>✗</th><th>✓</th><th>Why?</th></tr></thead><tbody>' + b.r.map(function(r){ return '<tr><td class="bad">' + fmt(r[0]) + '</td><td class="good">' + fmt(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join("") + '</tbody></table></div></section>';
    case "tief": return '<section class="tief"><div class="th">🔬 ' + fmt(b.x) + '</div><ul>' + b.r.map(function(r){ return '<li>' + fmt(r) + '</li>'; }).join("") + '</ul></section>';
    case "gl": return (b.x ? '<h4>' + fmt(b.x) + '</h4>' : "") + '<div class="gls">' + b.r.map(function(r){ return '<div class="gw"><div class="gwh"><b>' + fmt(r[0]) + '</b>' + sayBtn(r[0]) + '</div><div class="gwm">' + fmt(r[1]) + '</div>' + (r[2] ? '<div class="gwe"><span class="de">' + fmt(r[2]) + '</span>' + sayBtn(r[2]) + (I && r[3] ? '<span class="tr">' + fmt(r[3]) + '</span>' : "") + '</div>' : "") + '</div>'; }).join("") + '</div>';
    case "bw": return (b.x ? '<h4>' + fmt(b.x) + '</h4>' : "") + '<div class="bwg">' + b.r.map(function(r){ var pic = String(r[0]).charAt(0) === "#" ? '<span class="bsw" style="background:' + r[0] + '"></span>' : '<span class="bpe"' + kbA(r[1]) + '>' + r[0] + '</span>', word = esc(r[1]).replace(/\b(der|die|das|le|la|les)\b|\bl'/gi, function(m){ var q = m.toLowerCase(), g = q === "der" || q === "le" ? "m" : q === "das" ? "n" : q === "les" ? "pl" : (q === "die" ? (r[2] === "pl" ? "pl" : "f") : q === "la" ? "f" : (r[2] || "m")); return '<span class="art ' + g + '">' + m + '</span>'; }); return '<div class="bwc">' + pic + '<b>' + word + '</b>' + (I && r[3] ? '<i>' + esc(r[3]) + '</i>' : "") + '</div>'; }).join("") + '</div>';
    case "voc": var vp = b.r.map(function(r){ return oPic(r[0]); }), vany = vp.length > 0 && vp.every(function(x){ return x; }), vkb = b.r.length > 2 && b.r.every(function(r){ return kbA(r[0]); }); return (b.x ? '<h4>' + fmt(b.x) + '</h4>' : "") + '<div class="tw"><table class="dt voc' + (vany ? ' vp' : '') + '"><tbody>' + b.r.map(function(r, ri){ return '<tr>' + (vany || vkb ? '<td class="pic' + (vany ? "" : " kbx") + '"' + kbA(r[0]) + '>' + (vany ? vp[ri] : "") + '</td>' : "") + '<td class="de">' + fmt(r[0]) + sayBtn(r[0]) + '</td>' + (I ? '<td>' + fmt(r[1]) + '</td>' : "") + (r[2] ? '<td class="nt">' + fmt(r[2]) + '</td>' : "") + '</tr>'; }).join("") + '</tbody></table></div>';
    case "dlg": return (b.x ? '<h4>' + fmt(b.x) + '</h4>' : "") + '<div class="dlg">' + b.r.map(function(r, i){ return '<div class="ln ' + (i % 2 ? "b" : "a") + '"><b>' + esc(r[0]) + '</b><div><span class="de">' + fmt(r[1]) + '</span>' + sayBtn(r[1]) + (I && r[2] ? '<span class="tr">' + fmt(r[2]) + '</span>' : "") + '</div></div>'; }).join("") + '</div>';
  }
  return "";
}

function vocOf(l){ var o = []; (l.b || []).forEach(function(b){ if (b.t === "voc") b.r.forEach(function(r){ o.push(r); }); if (b.t === "bw") b.r.forEach(function(r){ if (String(r[0]).charAt(0) !== "#" || true) o.push([r[1], r[3] || ""]); }); }); return o; }

/* ---------- Übungen ---------- */
/* Verrät der Hinweis in Klammern die Antwort, wird er entfernt und die Lücke wird zur Auswahl (Wortbank). */
/* Texte auf Knöpfen und Lösungen: unverändert anzeigen (die Sprach-Bereinigung darf keine Antwort leeren) */
function escR(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function fmtR(s){ return escR(P(s)).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*([^*\s][^*]*?)\*/g, "<i>$1</i>").replace(/\{\{(.+?)\}\}/g, "<mark>$1</mark>").replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»"); }
function prepGaps(l){
  if (l._pg) return; l._pg = 1; gapFix(l);
  var pool = [], gaps = [];
  function splitH(t){ return String(t).replace(/\?\s*$/, "").split(/\s*(?:\/|…|,|\.\.\.|\boder\b|\bou\b|\bor\b)\s*/).map(function(x){ return x.trim().replace(/\?$/, ""); }).filter(Boolean); }
  (l.x || []).forEach(function(g){ g.i.forEach(function(it){ if (it.k !== "gap") return; var m = /\s*\(([^)]*)\)\s*$/.exec(it.s); if (!m) { if (it.c) gaps.push({ it: it, g: g }); return; }
    var raw = splitH(m[1]), hints = raw.map(norm), ans = it.a.map(function(a){ return norm(a.split("|")[0]); });
    /* 1) Der Hinweis nennt selbst die Auswahl (das/dass, ß oder ss, der/dem): genau diese Wörter werden zur Auswahl, Groß-/Kleinschreibung und ß/ss zählen. */
    var araw = /[,;:!=…]|\.\.\./.test(m[1]) ? [] : String(m[1]).replace(/\?\s*$/, "").split(/\s*(?:\/|\boder\b|\bou\b|\bor\b)\s*/).map(function(x){ return x.trim(); }).filter(Boolean), seen = {}, alt = araw.filter(function(w){ var k = w; if (seen[k]) return false; seen[k] = 1; return true; });
    if (alt.length >= 2 && alt.length <= 4 && ans.every(function(a){ return alt.some(function(w){ return norm(w) === a; }); })) { it.s = it.s.slice(0, m.index); it._alt = alt; return; }
    if (it.n) return;
    /* 2) Der Hinweis ist genau die Lösung: Hinweis entfernen, Wortbank aus anderen Lösungen dieser Lektion. */
    if (!hints.some(function(h){ return ans.indexOf(h) >= 0; })) { if (it.c) gaps.push({ it: it, g: g }); return; }
    it._s0 = it.s; it.s = it.s.slice(0, m.index); gaps.push({ it: it, g: g }); }); });
  gaps.forEach(function(o){ var parts = o.it.s.split("___"); o.it.a.forEach(function(a, i){ var w = a.split("|")[0], start = !i && /^\s*$/.test(parts[0]) || /[.!?:]\s*$/.test(parts[i]); pool.push({ w: start ? w.charAt(0).toLowerCase() + w.slice(1) : w, k: norm(w), sec: i > 0 }); }); });
  var uniq = {}; pool = pool.filter(function(x){ if (uniq[x.k]) return false; uniq[x.k] = 1; return true; });
  /* Auswahl aus dem Hinweis */
  (l.x || []).forEach(function(g){ g.i.forEach(function(it){ if (!it._alt) return; var parts = it.s.split("___");
    it._o = it.a.map(function(a, i){ var right = a.split("|")[0], start = !i && /^\s*$/.test(parts[0]) || /[.!?:]\s*$/.test(parts[i]), opts = it._alt.map(function(x){ return start ? x.charAt(0).toUpperCase() + x.slice(1) : x; });
      if (opts.indexOf(right) < 0) { var k = norm(right), j = opts.findIndex(function(x){ return norm(x) === k; }); if (j >= 0) opts[j] = right; else opts.push(right); }
      /* Groß-/Kleinschreibung darf die Lösung nicht verraten: weicht nur die richtige Antwort ab, beginnen alle groß */
      var up = function(x){ return x.charAt(0).toUpperCase() + x.slice(1); }, isUp = function(x){ return x !== "" && x.charAt(0) !== x.charAt(0).toLowerCase(); }, rest = opts.filter(function(x){ return x !== right; });
      if (rest.length && rest.every(function(x){ return isUp(x) !== isUp(right); })) { var all = opts.map(up); if (all.every(function(x, n){ return all.indexOf(x) === n; })) { opts = all; it._cf = 1; } }
      return shuffle(opts); }); }); });
  gaps.forEach(function(o){ var parts = o.it.s.split("___"); o.it._o = o.it.a.map(function(a, i){
    var key = norm(a.split("|")[0]), start = !i && /^\s*$/.test(parts[0]) || /[.!?:]\s*$/.test(parts[i]), others = shuffle(pool.filter(function(x){ return !x.sec && x.k !== key && o.it.a.map(function(z){ return norm(z.split("|")[0]); }).indexOf(x.k) < 0; })).slice(0, Math.min(5, Math.max(3, pool.length - 1))).map(function(x){ return x.w; });
    var right = a.split("|")[0]; right = start ? right.charAt(0).toLowerCase() + right.slice(1) : right;
    var opts = shuffle(others.concat([right])); return start ? opts.map(function(x){ return x.charAt(0).toUpperCase() + x.slice(1); }) : opts; });
    /* Zu wenig Auswahl (weniger als 3 Wörter): keine Wortbank, die Lücke bleibt zum Selbstschreiben (mit Hinweis, falls es einen gab). */
    if (o.it._o.some(function(a){ return a.length < 3; })) { delete o.it._o; if (o.it._s0) o.it.s = o.it._s0; } });
}
/* Satz bauen: Groß-/Kleinschreibung und Abstände vor Satzzeichen zählen nicht, nur die Reihenfolge der Wörter. */
function ordS(s){ return String(s).replace(/\s+([.,!?;:…])/g, "$1").replace(/(['’])\s+/g, "$1"); }
function ordN(s){ return String(s).toLowerCase().replace(/[’]/g, "'").replace(/[.,!?;:…„“"«»]/g, "").replace(/(')\s+/g, "$1").replace(/\s+/g, " ").trim(); }
/* Lücken aufbereiten: mehrere richtige Antworten für EINE Lücke gelten alle; fehlt die Lücke im Text, wird sie ergänzt. */
function gapFix(l){ (l.x || []).forEach(function(g){ g.i.forEach(function(it){ if (it.k !== "gap" || it._gf) return; it._gf = 1; var n = it.s.split("___").length - 1;
  if (!n) { var m = /\s*\([^)]*\)\s*$/.exec(it.s); it.s = m && !/:\s*$/.test(it.s) ? it.s.slice(0, m.index) + " ___" + it.s.slice(m.index) : it.s + " ___"; n = 1; }
  if (n > it.a.length && it.s.indexOf("  →  ") > 0) { var ax = it.s.lastIndexOf("  →  "); if (it.s.slice(ax).split("___").length - 1 >= it.a.length) { it.s = it.s.slice(0, ax).replace(/___/g, "…") + it.s.slice(ax); n = it.s.split("___").length - 1; } }
  if (n > 1 && it.a.length === 1) { it.s = it.s.replace(/___(\s+___)+/g, "___"); n = it.s.split("___").length - 1; }
  if (n === 1 && it.a.length > 1) it.a = [it.a.join("|")]; }); }); }
function exItem(it, done){
  var el = document.createElement("div"); el.className = "ei"; var fin = false;
  function res(ok, fb){ if (fin) return; fin = true; el.classList.add(ok ? "ok" : "bad"); done(ok); }
  function fbox(ok, extra){ var f = el.querySelector(".fb"); f.className = "fb " + (ok ? "ok" : "bad"); f.innerHTML = (ok ? "✓ " + L("Richtig!", "Correct !") : "✗ " + L("Leider falsch.", "Pas tout à fait.")) + (extra ? " " + extra : "") + (it.e ? '<div class="why">' + fmt(it.e) + '</div>' : ""); }
  if (it.k === "mc") {
    el.innerHTML = '<div class="q">' + fmt(it.q3 ? it.q3() : it.q) + '</div>' + (it.q3 && WZ.lang !== "de" ? '<p class="muted" style="margin:-4px 0 8px">' + fmt(it.q.map(function(x){ return typeof x === "string" ? x.replace(/\s*\([^()]*_{3,}[^()]*\)\s*$/, "").replace(/_{3,}/g, "…") : x; })) + '</p>' : '') + '<div class="opts">' + it.o.map(function(o, i){ return '<button type="button" class="opt" data-i="' + i + '">' + fmtR(o) + '</button>'; }).join("") + '</div><div class="fb"></div>';
    $$(".opt", el).forEach(function(b){ b.onclick = function(){ if (fin) return; var i = +b.getAttribute("data-i"), ok = i === it.a; $$(".opt", el).forEach(function(x, j){ x.disabled = true; if (j === it.a) x.classList.add("right"); }); if (!ok) b.classList.add("wrong"); fbox(ok); res(ok); }; });
    if (window.KB && it.o[it.a] && /^\p{Extended_Pictographic}\S*\s/u.test(plain(it.q3 ? it.q3() : it.q))) KB.q($(".q", el), KB.f("de", curL ? curL.id : "", plain(it.o[it.a])));
  } else if (it.k === "gap") {
    var parts = it.s.split("___"), n = parts.length - 1, h = "";
    parts.forEach(function(p, i){ h += esc(p); if (i < n && it._o) h += '<button type="button" class="gi gs" data-nsel="1" data-i="' + i + '" aria-label="' + L("Lücke", "blanc") + ' ' + (i + 1) + '">…</button>'; else if (i < n) h += '<input class="gi" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + L("Lücke", "blanc") + ' ' + (i + 1) + '" size="' + Math.max(5, Math.min(14, (it.a[i] || "").split("|")[0].length + 2)) + '">'; });
    el.innerHTML = '<div class="q gq">' + h + '</div>' + (it._o ? '<div class="bank gbank" aria-live="polite"></div>' : "") + '<div class="row"><button type="button" class="btn sm chk">' + L("Prüfen", "Vérifier") + '</button></div><div class="fb"></div>';
    var ins = $$(".gi", el);
    if (it._o) {
      var act = 0, gb = $(".gbank", el);
      ins.forEach(function(sl){ sl.value = ""; sl.onkeydown = null; });
      var drawBank = function(){
        if (fin) return; ins.forEach(function(b, k){ b.classList.toggle("act", k === act); });
        gb.innerHTML = it._o[act].map(function(o){ return '<button type="button" class="wd">' + escR(o) + '</button>'; }).join("");
        $$(".wd", gb).forEach(function(c, k){ c.onclick = function(){ if (fin) return; var w = it._o[act][k]; ins[act].value = w; ins[act].textContent = w; ins[act].classList.add("filled");
          var nx = -1; ins.forEach(function(b, q){ if (nx < 0 && !b.value) nx = q; }); if (nx >= 0) act = nx; drawBank(); }; });
      };
      ins.forEach(function(b, k){ b.onclick = function(){ if (fin) return; act = k; drawBank(); }; });
      drawBank();
    }
    function check(){
      if (fin) return; var all = true;
      ins.forEach(function(inp, i){ var ok = it.a[i].split("|").some(function(a){ return it._alt ? (it._cf ? a.trim().toLowerCase() === String(inp.value).trim().toLowerCase() : a.trim() === String(inp.value).trim()) : norm(a) === norm(inp.value); }); inp.classList.add(ok ? "ok" : "bad"); if (!ok) { all = false; } inp.readOnly = true; inp.disabled = true; });
      $(".chk", el).disabled = true; if (it._o) { var gb2 = $(".gbank", el); if (gb2) gb2.style.display = "none"; ins.forEach(function(b){ b.classList.remove("act"); }); }
      fbox(all, all ? "" : "<br>" + L("Richtig wäre: ", "Réponse attendue : ") + '<b>' + it.a.map(function(a){ return escR(a.split("|")[0]); }).join(" · ") + '</b>'); res(all);
    }
    $(".chk", el).onclick = check; ins.forEach(function(inp){ inp.onkeydown = function(e){ if (e.key === "Enter") { e.preventDefault(); var k = ins.indexOf(inp); if (k < ins.length - 1) ins[k + 1].focus(); else check(); } }; });
  } else if (it.k === "ord") {
    var words = shuffle(it.w.map(function(w, i){ return { w: w, i: i }; })), line = [];
    el.innerHTML = '<div class="q">' + L("Bilde einen Satz:", "Forme une phrase :") + '</div><div class="ans" aria-live="polite"></div><div class="bank"></div><div class="row"><button type="button" class="btn sm chk">' + L("Prüfen", "Vérifier") + '</button><button type="button" class="btn sm rst">' + L("Zurück", "Effacer") + '</button></div><div class="fb"></div>';
    function draw(){
      $(".ans", el).innerHTML = line.map(function(x, k){ return '<button type="button" class="wd" data-k="' + k + '">' + escR(x.w) + '</button>'; }).join("") || '<span class="muted">' + L("Tippe die Wörter in der richtigen Reihenfolge an.", "Touche les mots dans le bon ordre.") + '</span>';
      $(".bank", el).innerHTML = words.map(function(x, k){ return '<button type="button" class="wd" data-k="' + k + '">' + escR(x.w) + '</button>'; }).join("");
      $$(".ans .wd", el).forEach(function(b){ b.onclick = function(){ if (fin) return; words.push(line.splice(+b.getAttribute("data-k"), 1)[0]); draw(); }; });
      $$(".bank .wd", el).forEach(function(b){ b.onclick = function(){ if (fin) return; line.push(words.splice(+b.getAttribute("data-k"), 1)[0]); draw(); }; });
    }
    draw();
    $(".rst", el).onclick = function(){ if (fin) return; words = words.concat(line); line = []; draw(); };
    $(".chk", el).onclick = function(){ if (fin || !line.length) return; var s = line.map(function(x){ return x.w; }).join(" "), ok = it.a.some(function(a){ return ordN(a) === ordN(s); }); $(".chk", el).disabled = true; $(".rst", el).disabled = true; fbox(ok, ok ? "" : "<br>" + L("Richtig wäre: ", "Réponse attendue : ") + '<b>' + escR(ordS(it.a[0])) + '</b>'); res(ok); };
  } else if (it.k === "mat") {
    /* Eine Frage nach der anderen: oben das Wort, darunter Antworten; gelöste Paare bleiben als Liste stehen. */
    var ps = shuffle(it.p.map(function(x){ return { l: fmtR(x[0]), r: fmtR(P(x[1])), w: x[1] }; })), at = 0, miss = 0, busy = false;
    el.innerHTML = '<div class="q">' + L("Was passt dazu?", "Qu'est-ce qui va avec ?") + ' <span class="mn"></span></div><div class="mq" aria-live="polite"></div><div class="mo"></div><div class="md"></div><div class="fb"></div>';
    var ask = function(){
      var c = ps[at], ok = {}, all = []; busy = false;
      ps.forEach(function(x){ if (x.l === c.l) ok[x.r] = 1; if (all.indexOf(x.r) < 0) all.push(x.r); });
      var opts = shuffle(shuffle(all.filter(function(r){ return !ok[r]; })).slice(0, 3).concat([c.r])), first = true;
      $(".mn", el).textContent = (at + 1) + " / " + ps.length;
      $(".mq", el).innerHTML = c.l; $(".mq", el).classList.toggle("em", !/[A-Za-z0-9\u00c0-\u017f]/.test($(".mq", el).textContent));
      $(".mo", el).innerHTML = opts.map(function(r){ return '<button type="button" class="mi">' + r + '</button>'; }).join("");
      $(".mo", el).classList.toggle("one", $$(".mi", el).some(function(b){ return b.textContent.length > 20; }));
      $$(".mi", el).forEach(function(b, k){ b.onclick = function(){
        if (busy || fin) return;
        if (opts[k] !== c.r) { if (first) { miss++; first = false; } b.classList.add("no"); b.disabled = true; return; }
        busy = true; b.classList.add("fix");
        $(".md", el).insertAdjacentHTML("beforeend", '<div class="mp' + (first ? "" : " re") + '"><b>' + c.l + '</b><span>' + c.r + '</span></div>');
        setTimeout(function(){
          if (++at < ps.length) { ask(); return; }
          $(".mq", el).remove(); $(".mo", el).remove(); $(".mn", el).textContent = "";
          fbox(miss === 0); if (miss) { $(".fb", el).className = "fb re"; $(".fb", el).innerHTML = "↻ " + (ps.length - miss) + " / " + ps.length + " " + L("beim ersten Versuch richtig.", "justes du premier coup."); }
          res(miss === 0);
        }, 600);
      }; });
    };
    ask();
    if (window.KB && ps.every(function(x){ return !/[A-Za-z0-9\u00c0-\u017f]/.test(x.l); })) KB.all(ps.map(function(x){ return KB.f("de", curL ? curL.id : "", plain(x.w)); }), function(R){ var old = at < ps.length ? ps[at].l : ""; ps.forEach(function(x, i){ x.l = KB.img(R[i]); }); var q = $(".mq", el); if (q && q.innerHTML === old) q.innerHTML = ps[at].l; });
  } else if (it.k === "hoer") {
    el.innerHTML = '<div class="q">🎧 ' + L("Hör zu und antworte.", "Écoute et réponds.") + ' <button type="button" class="btn sm hpl">▶ ' + L("Anhören", "Écouter") + '</button></div><div class="q">' + fmt(it.q) + '</div><div class="opts">' + it.o.map(function(o, i){ return '<button type="button" class="opt" data-i="' + i + '">' + fmtR(o) + '</button>'; }).join("") + '</div><div class="fb"></div>';
    $(".hpl", el).onclick = function(){ say(it.s); };
    $$(".opt", el).forEach(function(b){ b.onclick = function(){ if (fin) return; var i = +b.getAttribute("data-i"), ok = i === it.a; $$(".opt", el).forEach(function(x, j){ x.disabled = true; if (j === it.a) x.classList.add("right"); }); if (!ok) b.classList.add("wrong"); fbox(ok, '<div class="why">' + L("Text: ", "Texte : ") + '<i>' + fmt(it.s) + '</i></div>'); res(ok); }; });
  } else if (it.k === "diktat") {
    el.innerHTML = '<div class="q">✍️ ' + L("Diktat: Hör zu und schreibe den Satz.", "Dictée : écoute et écris la phrase.") + ' <button type="button" class="btn sm hpl">▶ ' + L("Anhören", "Écouter") + '</button></div><input class="gi dk" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:100%"><div class="row"><button type="button" class="btn sm chk">' + L("Prüfen", "Vérifier") + '</button></div><div class="fb"></div>';
    $(".hpl", el).onclick = function(){ say(it.s); };
    $(".chk", el).onclick = function(){ if (fin) return; var v = $(".dk", el), ok = norm(v.value) === norm(plain(it.s)); v.readOnly = true; $(".chk", el).disabled = true; v.classList.add(ok ? "ok" : "bad"); fbox(ok, ok ? "" : "<br>" + L("Richtig wäre: ", "Réponse attendue : ") + '<b>' + esc(plain(it.s)) + '</b>'); res(ok); };
  } else if (it.k === "sort") {
    var sw = shuffle(it.w.map(function(w, i){ return { w: w[0], c: w[1], i: i }; })), sel2 = null, left = it.w.length, miss2 = 0;
    el.innerHTML = '<div class="q">🗂 ' + L("Sortiere: Tippe ein Wort an, dann die passende Gruppe.", "Trie : touche un mot, puis le bon groupe.") + '</div><div class="sbank"></div><div class="scats">' + it.c.map(function(c, i){ return '<div class="scat" data-c="' + i + '"><button type="button" class="sch">' + fmt(c) + '</button><div class="sin"></div></div>'; }).join("") + '</div><div class="fb"></div>';
    function drawS(){ $(".sbank", el).innerHTML = sw.map(function(x, k){ return '<button type="button" class="wd' + (sel2 === k ? " sel" : "") + '" data-k="' + k + '">' + fmtR(x.w) + '</button>'; }).join("");
      $$(".sbank .wd", el).forEach(function(b){ b.onclick = function(){ if (fin) return; sel2 = +b.getAttribute("data-k"); drawS(); }; }); }
    $$(".scat", el).forEach(function(cd){ $(".sch", cd).onclick = function(){ if (fin || sel2 === null) return; var x = sw[sel2], ci = +cd.getAttribute("data-c");
      if (x.c === ci) { var s = document.createElement("span"); s.className = "wd fixd"; s.innerHTML = fmtR(x.w); $(".sin", cd).appendChild(s); sw.splice(sel2, 1); sel2 = null; left--; drawS(); if (!left) { fbox(miss2 === 0); res(miss2 === 0); } }
      else { miss2++; cd.classList.add("shake"); setTimeout(function(){ cd.classList.remove("shake"); }, 400); } }; });
    drawS();
  }
  return el;
}
function countItems(l){ return (l.x || []).reduce(function(a, g){ return a + g.i.length; }, 0); }

/* ---------- Ansichten ---------- */
var root, cur = null;
function crumb(parts){ return '<div class="crumb"><span><a href="index.html">Oratio Place</a> › ' + parts.map(function(p){ return p[1] ? '<a href="' + p[1] + '">' + esc(p[0]) + '</a>' : esc(p[0]); }).join(" › ") + '</span>' + '<span class="ctl"><button type="button" class="sayt' + (HLON ? " on" : "") + '" id="hlT" aria-pressed="' + HLON + '">🖍 ' + L("Markierungen", "Surlignage") + ': ' + (HLON ? L("an", "oui") : L("aus", "non")) + '</button>' + (synth ? '<button type="button" class="sayt' + (SAYON ? " on" : "") + '" id="sayT" aria-pressed="' + SAYON + '">🔊 ' + L("Aussprache", "Prononciation") + ': ' + (SAYON ? L("an", "oui") : L("aus", "non")) + '</button>' : "") + '</span></div>'; }
function badge(k){ var v = lvInfo(k); return '<span class="lvb" style="--lc:' + v[3] + '">' + (k === "R" ? "📚" : k === "G" ? "📘" : k) + '</span>'; }
function pct(k){ var ls = lessonsOf(k); if (!ls.length) return 0; return Math.round(100 * ls.filter(function(l){ return prog[l.id] && prog[l.id].done; }).length / ls.length); }

function home(){
  var tot = DE.lessons.filter(function(l){ return !isRef(l.lv); }).length, dn = DE.lessons.filter(function(l){ return !isRef(l.lv) && prog[l.id] && prog[l.id].done; }).length;
  root.innerHTML = crumb([[L("Deutschkurs", "Cours d'allemand")]]) +
    '<section class="dhero"><div class="dh-t"><h1>' + L("Deutschkurs von A1 bis C1", "Cours d'allemand de A1 à C1") + '</h1><p>' + L("Ein Kurs zum Lernen und Nachschlagen (A1 kostenlos; Grammatik mit Nachschlage-Bereich und A2 bis C1 mit Zugangscode): Erklärungen, Tabellen, Beispiele zum Anhören und Übungen mit Sofort-Korrektur. Gemacht für Französischsprachige – die höheren Stufen, die komplette Grammatik und der Nachschlage-Bereich helfen auch Muttersprachlern.", "Un cours pour apprendre et consulter (A1 gratuit ; grammaire avec référence et A2 à C1 avec code d\'accès) : explications, tableaux, exemples à écouter et exercices corrigés tout de suite. Conçu pour les francophones – les niveaux avancés, la grammaire complète et la section Référence aident aussi les germanophones.") + '</p><div class="dh-s"><span>' + dn + ' / ' + tot + ' ' + L("Lektionen geschafft", "leçons terminées") + '</span></div></div><div class="dh-f" aria-hidden="true"><svg viewBox="0 0 150 100" width="150" height="100"><g transform="rotate(-6 40 40)"><rect x="6" y="14" width="68" height="16" fill="#111"/><rect x="6" y="30" width="68" height="16" fill="#dd0000"/><rect x="6" y="46" width="68" height="16" fill="#ffce00"/></g><g transform="rotate(5 110 50)"><rect x="76" y="30" width="22" height="48" fill="#0055a4"/><rect x="98" y="30" width="22" height="48" fill="#fff"/><rect x="120" y="30" width="22" height="48" fill="#ef4135"/></g><text x="8" y="94" font-family="Georgia,serif" font-weight="800" font-size="26" fill="#fff">Ä ö ß ü</text></svg></div></section>' +
    '<div class="card srch"><input id="dS" class="in" type="search" placeholder="' + L("Suchen: z. B. Dativ, Konjunktiv, Perfekt, weil, Artikel …", "Chercher : p. ex. datif, subjonctif, parfait, weil, article …") + '" aria-label="' + L("Suchen", "Chercher") + '"><div id="dSR"></div></div>' +
    '<div class="lvgrid">' + LV.map(function(v){ var ls = lessonsOf(v[0]), p = pct(v[0]); return '<a class="lvcard" href="#/' + v[0] + '" style="--lc:' + v[3] + '">' + '<div class="lvl">' + badge(v[0]) + (ls.some(function(x){ return x.locked; }) ? '<span class="lkb" aria-hidden="true">🔒</span>' : "") + '</div><div><h2>' + esc(v[1][I]) + '</h2><p>' + esc(v[2][I]) + '</p><div class="pb"><i style="width:' + p + '%"></i></div><small>' + (ls.length ? ls.length + ' ' + (v[0] === "G" ? L("Kapitel", "chapitres") : L(isRef(v[0]) ? "Seiten" : "Lektionen", isRef(v[0]) ? "pages" : "leçons")) + (!isRef(v[0]) ? ' · ' + p + ' %' : "") + (ls.some(function(x){ return x.locked; }) ? ' · ' + L("gesperrt", "verrouillé") : "") : L("Kommt bald", "Bientôt")) + '</small></div></a>'; }).join("") + '</div>' +
    '<div class="card"><h2 style="margin-top:0">' + L("So lernst du am besten", "Comment bien apprendre") + '</h2><ul class="ul"><li>' + L("**Jeden Tag etwas** ist besser als einmal pro Woche viel: 15 bis 20 Minuten reichen.", "**Un peu chaque jour** vaut mieux que beaucoup une fois par semaine : 15 à 20 minutes suffisent.") + '</li><li>' + L("**Laut sprechen**: Schalte oben rechts „Aussprache“ ein, dann erscheint bei jedem Satz ein 🔊 zum Anhören.", "**Parler à voix haute** : active « Prononciation » en haut à droite, un 🔊 apparaît alors à chaque phrase.") + '</li><li>' + L("**Nomen immer mit Artikel lernen** – „der Tisch“, nicht nur „Tisch“.", "**Toujours apprendre les noms avec leur article** – « der Tisch », pas seulement « Tisch ».") + '</li><li>' + L("**Fehler sind normal.** Die Übungen zeigen dir sofort die richtige Lösung und den Grund.", "**Les erreurs sont normales.** Les exercices te montrent aussitôt la bonne réponse et la raison.") + '</li><li>' + L("Der Fortschritt wird nur in diesem Browser gespeichert – nichts wird hochgeladen.", "La progression est enregistrée uniquement dans ce navigateur – rien n'est envoyé.") + '</li></ul>' +
    '<div class="row"><a class="btn sm" href="#/k/all">🃏 ' + L("Vokabelkarten (alle)", "Cartes de vocabulaire (toutes)") + '</a> <a class="btn sm" href="#/l/r-redewendungen">💬 ' + L("Redewendungen", "Expressions idiomatiques") + '</a> <a class="btn sm" href="#/l/r-sprichwoerter">📜 ' + L("Sprichwörter", "Proverbes") + '</a><button class="btn sm" id="dRst">' + L("Fortschritt zurücksetzen", "Réinitialiser la progression") + '</button></div></div>';
  root.innerHTML = root.innerHTML.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  $("#dRst").onclick = function(){ if (this.getAttribute("data-s") !== "1") { this.setAttribute("data-s", "1"); this.textContent = L("Wirklich zurücksetzen? Nochmal tippen.", "Vraiment ? Touche encore."); return; } prog = {}; save(); home(); };
  $("#dS").oninput = function(){ search(this.value); };
}
function searchText(l){
  if (l._s) return l._s; var t = [P(l.t), P(l.s || ""), l.k || ""];
  (l.b || []).forEach(function(b){ if (b.x) t.push(plain(b.x)); if (b.r) b.r.forEach(function(r){ t.push(Array.isArray(r) ? r.map(function(c){ return plain(c); }).join(" ") : plain(r)); }); if (b.h) b.h.forEach(function(c){ t.push(plain(c)); }); });
  // beide Sprachen durchsuchbar
  var tt = l.t[0] + " " + l.t[1] + " " + (l.s ? l.s[0] + " " + l.s[1] : "") + " " + t.join(" ");
  return l._s = fold(tt);
}
/* Wort-Treffer: zeigt das gesuchte Wort selbst mit Bedeutung/Beispiel und Kapitel – nicht nur Kapitel-Titel. */
function wordHits(q){
  var A = [], seen = {}; function tok(c){ return fold(plain(P(c))).split(/[^a-z0-9'’-]+/); }
  function hit(c){ var t = fold(plain(P(c))); return q.indexOf(" ") > 0 ? (t.indexOf(q) >= 0 ? 1 : 0) : (tok(c).indexOf(q) >= 0 ? 2 : (q.length > 3 && tok(c).some(function(x){ return x.indexOf(q) === 0; }) ? 1 : 0)); }
  DE.lessons.forEach(function(l){ if (l.locked) return; (l.b || []).forEach(function(b){ if (!b || !/^(voc|bw|tb|gl)$/.test(b.t)) return; b.r.forEach(function(r){
    if (!Array.isArray(r)) return; var w = b.t === "bw" ? r[1] : r[0], m = b.t === "bw" ? r[3] : r[1], e = b.t === "bw" ? "" : r[2], s = Math.max(hit(w) * 2, I && m && (b.t !== "tb") ? hit(m) * 2 - 1 : 0, b.t === "tb" && m ? hit(m) : 0); if (!s) return;
    var a = plain(P(w)), k = fold(a); if (!a || a.length > 90 || seen[k]) return; seen[k] = 1;
    var g = b.t === "tb" ? plain(P(m || "")) : (I ? plain(P(m || "")) : ""), x = plain(P(e || "")); if (x.length > 110) x = ""; if (g.length > 110) g = "";
    A.push({ s: s + (b.t === "tb" ? 0 : 1), h: '<li><a href="#/l/' + l.id + '">' + badge(l.lv) + '<span><b>' + esc(a) + '</b>' + (g ? ' – ' + esc(g) : '') + (x ? '<br><i>' + esc(x) + '</i>' : '') + '<br><small>→ ' + esc(P(l.t)) + '</small></span></a></li>' }); }); }); });
  A.sort(function(a, b){ return b.s - a.s; }); return A.slice(0, 12).map(function(x){ return x.h; }).join("");
}
function search(q){
  var out = $("#dSR"); q = fold(q.trim()); if (q.length < 2) { out.innerHTML = ""; return; }
  var ws = q.split(/\s+/), hits = DE.lessons.filter(function(l){ var s = searchText(l); return ws.every(function(w){ return s.indexOf(w) >= 0; }); });
  hits.sort(function(a, b){ var ta = fold(a.t[0] + a.t[1]).indexOf(ws[0]) >= 0 ? 0 : 1, tb = fold(b.t[0] + b.t[1]).indexOf(ws[0]) >= 0 ? 0 : 1; return ta - tb; });
  var wh = wordHits(q); out.innerHTML = (wh ? '<h4 style="margin:12px 0 4px">' + (WZ.lang === "fr" ? "Mots" : WZ.lang === "en" ? "Words" : "Wörter") + '</h4><ul class="hits">' + wh + '</ul>' : "") + (wh && hits.length ? '<h4 style="margin:12px 0 4px">' + (WZ.lang === "fr" ? "Chapitres" : WZ.lang === "en" ? "Chapters" : "Kapitel") + '</h4>' : "") + (hits.length ? '<ul class="hits">' + hits.slice(0, 30).map(function(l){ return '<li><a href="#/l/' + l.id + '">' + badge(l.lv) + '<span><b>' + esc(l.t[I]) + '</b><br><small>' + esc(P(l.s || "")) + '</small></span></a></li>'; }).join("") + '</ul>' : wh ? "" : '<p class="muted">' + L("Nichts gefunden.", "Rien trouvé.") + '</p>' );
}

function level(k){
  var v = lvInfo(k); if (!v) return home();
  var ls = lessonsOf(k);
  root.innerHTML = crumb([[L("Deutschkurs", "Cours d'allemand"), "#/"], [k + " – " + v[1][I]]]) +
    '<section class="lvhead" style="--lc:' + v[3] + '">' + badge(k) + '<div><h1>' + (isRef(k) ? "" : k + " – ") + esc(v[1][I]) + '</h1><p>' + esc(v[2][I]) + '</p></div></section>' +
    (ls.some(function(x){ return x.locked; }) ? '<article class="card les">' + unlockBox(k) + '</article>' : "") +
    (ls.length ? '<ol class="llist">' + ls.map(function(l, i){ var d = prog[l.id] || {}; return '<li><a class="lrow' + (d.done ? " done" : "") + '" href="#/l/' + l.id + '"><span class="ln">' + (isRef(k) ? "•" : i + 1) + '</span><span class="lt"><b>' + esc(l.t[I]) + '</b><small>' + esc(P(l.s || "")) + '</small></span><span class="ls">' + (l.locked ? "🔒" : d.done ? "✓" + (d.best != null ? " " + d.best + " %" : "") : "") + '</span></a></li>'; }).join("") + '</ol>' : '<div class="card"><p>' + L("Dieser Bereich wird gerade gebaut und kommt bald.", "Cette section est en cours de construction et arrive bientôt.") + '</p></div>') +
    '<p><a class="btn sm" href="#/">← ' + L("Zur Übersicht", "Retour à l'accueil") + '</a></p>';
  if (ls.some(function(x){ return x.locked; })) bindUnlock(k);
}

function lesson(id){
  var l = byId(id); if (!l) return home();
  if (l.locked) return lockPage(l);
  curL = l;
  if (IMM && l.x && !l._imx) { l._imx = 1; l.x = l.x.map(function(g){ return { t: g.t, i: g.i.filter(function(it){ return !frItem(it); }) }; }).filter(function(g){ return g.i.length; }); }
  var v = lvInfo(l.lv), ls = lessonsOf(l.lv), ix = ls.indexOf(l), d = prog[l.id] || {}, total = countItems(l), correct = 0, answered = 0, voc = vocOf(l);
  root.innerHTML = crumb([[L("Deutschkurs", "Cours d'allemand"), "#/"], [isRef(l.lv) ? v[1][I] : l.lv + " – " + v[1][I], "#/" + l.lv], [l.t[I]]]) +
    '<section class="lvhead bk" style="--lc:' + v[3] + '"><div class="kap">' + (isRef(l.lv) ? v[1][I] : L("Kapitel", "Chapitre") + ' ' + (ix + 1) + ' · ' + l.lv + ' – ' + v[1][I]) + '</div><h1>' + esc(l.t[I]) + '</h1><p>' + esc(P(l.s || "")) + '</p><div class="orn">❦</div></section>' +
    '<article class="card les">' + (l.b || []).concat(WZ.lang === "en" && window.EN_FEHLER && EN_FEHLER.de[l.id] ? [{ t: "fehlerEn", r: EN_FEHLER.de[l.id] }] : []).map(renderBlock).join("") + '</article>' +
    (total ? '<section class="card exs"><h2 style="margin-top:0">✏️ ' + L("Übungen", "Exercices") + '</h2><div id="dEx"></div><div id="dRes" class="res" aria-live="polite"></div></section>' : "") +
    '<div class="row nav">' + (ix > 0 ? '<a class="btn" href="#/l/' + ls[ix - 1].id + '">← ' + esc(ls[ix - 1].t[I]) + '</a>' : '<a class="btn" href="#/' + l.lv + '">← ' + L("Übersicht", "Aperçu") + '</a>') +
    (voc.length && I ? '<a class="btn" href="#/k/' + l.id + '">🃏 ' + L("Vokabelkarten", "Cartes de vocabulaire") + '</a>' : "") +
    (!isRef(l.lv) ? '<button class="btn" id="dDone">' + (d.done ? '✓ ' + L("Geschafft", "Terminé") : L("Als geschafft markieren", "Marquer comme terminé")) + '</button>' : "") +
    (ix < ls.length - 1 ? '<a class="btn go" href="#/l/' + ls[ix + 1].id + '">' + esc(ls[ix + 1].t[I]) + ' →</a>' : '<a class="btn go" href="#/' + l.lv + '">' + L("Zur Übersicht", "Retour à l'aperçu") + '</a>') + '</div>';
  var dd = $("#dDone"); if (dd) dd.onclick = function(){ var p = prog[l.id] || (prog[l.id] = {}); p.done = !p.done; save(); this.textContent = p.done ? "✓ " + L("Geschafft", "Terminé") : L("Als geschafft markieren", "Marquer comme terminé"); };
  if (total) {
    prepGaps(l);
    var host = $("#dEx");
    l.x.forEach(function(g){
      var sec = document.createElement("div"); sec.className = "xgp"; sec.innerHTML = '<h4>' + fmt(g.t) + '</h4>'; host.appendChild(sec);
      g.i.forEach(function(it){
        sec.appendChild(exItem(it, function(ok){
          answered++; if (ok) correct++;
          if (answered === total) {
            var p = Math.round(100 * correct / total), pr = prog[l.id] || (prog[l.id] = {});
            pr.best = Math.max(pr.best || 0, p); if (p >= 60) pr.done = true; save();
            $("#dRes").innerHTML = '<b>' + L("Ergebnis", "Résultat") + ': ' + correct + ' / ' + total + ' (' + p + ' %)</b> – ' + (p === 100 ? L("Perfekt! 🎉", "Parfait ! 🎉") : p >= 80 ? L("Sehr gut! 👏", "Très bien ! 👏") : p >= 60 ? L("Gut gemacht – ein bisschen Wiederholung hilft noch.", "Bien joué – un peu de révision aidera encore.") : L("Lies die Erklärung noch einmal und versuch es nochmal.", "Relis l'explication et réessaie.")) + ' <button type="button" class="btn sm" id="dAgain">↻ ' + L("Nochmal üben", "Refaire") + '</button>';
            var a = $("#dAgain"); if (a) a.onclick = function(){ lesson(id); window.scrollTo(0, document.body.scrollHeight); };
            var dd2 = $("#dDone"); if (dd2 && pr.done) dd2.textContent = "✓ " + L("Geschafft", "Terminé");
          } else $("#dRes").textContent = answered + " / " + total;
        }));
      });
    });
  }
}

/* ---------- Vokabelkarten ---------- */
function cards(id){
  var src = id === "all" ? DE.lessons : [byId(id)].filter(Boolean), deck = [];
  src.forEach(function(l){ vocOf(l).forEach(function(r){ deck.push({ de: plain(r[0]), fr: plain(r[1]), n: r[2] ? plain(r[2]) : "" }); }); });
  var l0 = byId(id);
  if (!deck.length) { root.innerHTML = '<div class="card"><p>' + L("Keine Vokabeln gefunden.", "Aucun mot trouvé.") + '</p><a class="btn" href="#/">←</a></div>'; return; }
  var q = shuffle(deck), side = 0, known = 0, total = q.length, dirFr = false;
  root.innerHTML = crumb([[L("Deutschkurs", "Cours d'allemand"), "#/"], [L("Vokabelkarten", "Cartes de vocabulaire")]]) + '<h1>🃏 ' + L("Vokabelkarten", "Cartes de vocabulaire") + (l0 ? ' – ' + esc(l0.t[I]) : "") + '</h1><div class="card kc"><div class="kp" id="kP"></div><div class="kcard" id="kC" role="button" tabindex="0"></div><div class="row kb" id="kB"></div><div class="row"><button class="btn sm" id="kD"></button></div></div><p><a class="btn sm" href="' + (l0 ? "#/l/" + l0.id : "#/") + '">← ' + L("Zurück", "Retour") + '</a></p>';
  function draw(){
    $("#kP").textContent = known + " / " + total + " " + L("gewusst", "sues");
    var k = $("#kC"), kb = $("#kB");
    if (!q.length) { k.innerHTML = '<div class="kf"><b>🎉 ' + L("Alle Karten gewusst!", "Toutes les cartes sues !") + '</b></div>'; kb.innerHTML = '<button class="btn go" id="kN">↻ ' + L("Nochmal", "Recommencer") + '</button>'; $("#kN").onclick = function(){ q = shuffle(deck); known = 0; side = 0; draw(); }; return; }
    var c = q[0], front = dirFr ? c.fr : c.de, back = dirFr ? c.de : c.fr;
    k.className = "kcard" + (side ? " flip" : "");
    k.innerHTML = '<div class="kf">' + (side ? '<b>' + esc(back) + '</b>' + (c.n ? '<small>' + esc(c.n) + '</small>' : "") + '<small class="h">' + esc(front) + '</small>' : '<b>' + esc(front) + '</b><small class="h">' + L("Tippen zum Umdrehen", "Touche pour retourner") + '</small>') + '</div>';
    kb.innerHTML = side ? '<button class="btn" id="kBad">↻ ' + L("Noch mal", "À revoir") + '</button><button class="btn go" id="kOk">✓ ' + L("Gewusst", "Je savais") + '</button>' : '<button class="btn" id="kShow">' + L("Umdrehen", "Retourner") + '</button>' + ((synth && SAYON) ? '<button class="btn" id="kSay">🔊</button>' : "");
    if (side) { $("#kBad").onclick = function(){ q.push(q.shift()); side = 0; draw(); }; $("#kOk").onclick = function(){ q.shift(); known++; side = 0; draw(); }; }
    else { $("#kShow").onclick = function(){ side = 1; draw(); }; var s = $("#kSay"); if (s) s.onclick = function(){ say(c.de); }; }
    if (side) say(c.de);
  }
  $("#kC").onclick = function(){ if (q.length) { side = side ? 0 : 1; draw(); } };
  $("#kC").onkeydown = function(e){ if (e.key === " " || e.key === "Enter") { e.preventDefault(); this.click(); } };
  var D = $("#kD"); function dl(){ D.textContent = dirFr ? L("Richtung: Französisch → Deutsch", "Sens : français → allemand", "Direction: English → German") : L("Richtung: Deutsch → Französisch", "Sens : allemand → français", "Direction: German → English"); } dl();
  D.onclick = function(){ dirFr = !dirFr; side = 0; dl(); draw(); };
  draw();
}

/* ---------- Gesperrte Stufen (A2–C1): je Stufe eine eigene verschlüsselte Datei, Freischaltung per Lizenzschlüssel ---------- */
/* PREISE UND KAUFLINKS: unten bei "shop" eintragen (url = Payhip-Link der Stufe, price = Anzeige-Preis, z. B. "9,90 €").
   Leere url = Knopf wird nicht angezeigt. "alle" ist das Gesamtpaket A2–C1. */
DE.PRO = { api: "https://oratio-zugang.oratiokoevi.workers.dev", base: "werkzeuge/de_", ver: "43", key: "de-code", course: "de", levels: ["a2", "b1", "b2", "c1", "g", "r"],
  shop: { g: { url: "https://payhip.com/b/12yXc", price: "14,99 €" }, a2: { url: "https://payhip.com/b/UO5mh", price: "9,99 €" }, b1: { url: "https://payhip.com/b/yId6z", price: "9,99 €" }, b2: { url: "https://payhip.com/b/3w6NP", price: "9,99 €" }, c1: { url: "https://payhip.com/b/kF2E3", price: "9,99 €" }, alle: { url: "https://payhip.com/b/5K0f8", price: "39,99 €" } } };
var proBusy = false, proBins = {}, proDone = {};
function proNorm(c){ return String(c || "").replace(/[\s-]/g, "").toUpperCase(); }
function proB2U(b){ var s = atob(b), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
function proLoad(lv){
  if (!proBins[lv]) proBins[lv] = fetch(DE.PRO.base + lv + ".bin?v=" + DE.PRO.ver).then(function(r){ if (!r.ok) throw new Error("fetch"); return r.arrayBuffer(); }).then(function(b){ return new Uint8Array(b); });
  return proBins[lv];
}
/* Besitzer-Code (nur lokal, nie weitergeben): öffnet den Stufen-Schlüssel direkt aus der Datei. */
function proLocal(code, u){
  var n = u[0], salt = u.slice(1, 17), p = 17, wraps = [];
  for (var q = 0; q < n; q++) { wraps.push({ iv: u.slice(p, p + 12), ct: u.slice(p + 12, p + 60) }); p += 60; }
  return crypto.subtle.importKey("raw", new TextEncoder().encode(proNorm(code)), "PBKDF2", false, ["deriveKey"]).then(function(km){
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: 200000, hash: "SHA-256" }, km, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  }).then(function(k){
    var tryWrap = function(i){ if (i >= wraps.length) throw new Error("bad"); return crypto.subtle.decrypt({ name: "AES-GCM", iv: wraps[i].iv }, k, wraps[i].ct).catch(function(){ return tryWrap(i + 1); }); };
    return tryWrap(0);
  });
}
/* Käufer: Lizenzschlüssel wird beim Freischalt-Dienst geprüft; der gibt die Schlüssel der gekauften Stufen heraus. */
function proRemote(lic, lv){
  var dev = "", tok = ""; try { dev = localStorage.getItem("de-dev") || ""; if (!dev) { dev = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(12)), function(x){ return ("0" + x.toString(16)).slice(-2); }).join(""); localStorage.setItem("de-dev", dev); } tok = localStorage.getItem("de-tok") || ""; } catch(e){}
  return fetch(DE.PRO.api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: lic, dev: dev, tok: tok, course: DE.PRO.course, level: lv }) }).then(function(r){
    return r.json().catch(function(){ return {}; }).then(function(d){
      if (r.status === 403 || r.status === 400) throw new Error(d && d.error === "limit" ? "limit" : "bad");
      if (!r.ok || !d.mks) throw new Error("fetch");
      try { if (d.tok) localStorage.setItem("de-tok", d.tok); } catch(e){}
      return d.mks;
    });
  });
}
function proRun(u, raw){
  var n = u[0], p = 17 + n * 60, iv = u.slice(p, p + 12), ct = u.slice(p + 12);
  return crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]).then(function(mk){ return crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, mk, ct); }).catch(function(){ throw new Error("fetch"); }).then(function(plain){
    var ds = new DecompressionStream("gzip"), w = ds.writable.getWriter(); w.write(new Uint8Array(plain)); w.close();
    return new Response(ds.readable).text();
  }).then(function(src){ (0, eval)(src); });
}
/* Liste der gespeicherten Codes: { "CODE": ["a2","b1"] } – nur diese Stufen werden beim Start wieder geöffnet. */
function proSaved(){ try { var r = localStorage.getItem(DE.PRO.key); if (!r) return {}; if (r.charAt(0) === "{") return JSON.parse(r); var o = {}; o[r] = DE.PRO.levels.slice(); return o; } catch(e){ return {}; } }
function proSave(code, lvs){ try { var o = proSaved(), c = String(code).trim(); o[c] = (o[c] || []).concat(lvs).filter(function(x, i, a){ return a.indexOf(x) === i; }); localStorage.setItem(DE.PRO.key, JSON.stringify(o)); } catch(e){} }
function proOpen(code, lv){
  if (lv === "r") lv = "g";
  if (!window.crypto || !crypto.subtle || typeof DecompressionStream === "undefined") return Promise.reject(new Error("nosupport"));
  var mks = null;
  function remote(){ return mks ? Promise.resolve(mks) : proRemote(String(code).trim(), lv).then(function(m){ mks = m; return m; }); }
  function open(l){
    if (proDone[l]) return Promise.resolve();
    return proLoad(l).then(function(u){
      return proLocal(code, u).then(function(r){ return r; }, function(){ return remote().then(function(m){ var kk = l === "r" ? "g" : l; if (!m[kk]) throw new Error("bad"); return proB2U(m[kk]); }); }).then(function(raw){ return proRun(u, raw); }).then(function(){ proDone[l] = 1; });
    });
  }
  return open(lv).then(function(){
    var got = [lv], rest = (mks ? Object.keys(mks).concat(mks.g ? ["r"] : []) : DE.PRO.levels).filter(function(x){ return x !== lv && DE.PRO.levels.indexOf(x) > -1; });
    return rest.reduce(function(p, l){ return p.then(function(){ return open(l).then(function(){ got.push(l); }, function(){}); }); }, Promise.resolve()).then(function(){ proSave(code, got); });
  });
}
function proStart(){
  var o = proSaved(), codes = Object.keys(o), ok = 0, bad = 0;
  if (!codes.length) return;
  codes.reduce(function(p, c){ return p.then(function(){
    return o[c].filter(function(l){ return !proDone[l]; }).reduce(function(q, l){ return q.then(function(){ return proOpen(c, l).then(function(){ ok++; }, function(e){ if (e && e.message === "bad") bad++; }); }); }, Promise.resolve());
  }); }, Promise.resolve()).then(function(){ if (!ok && bad && DE.lessons.some(function(x){ return x.locked; })) { try { localStorage.removeItem(DE.PRO.key); } catch(e){} } route(); });
}
function shopHtml(lv){
  var sh = DE.PRO.shop || {}, one = sh[lv === "R" ? "g" : lv.toLowerCase()] || {}, all = sh.alle || {};
  function b(o, label, go){ return o.url ? '<a class="btn' + (go ? " go" : "") + '" href="' + esc(o.url) + '" target="_blank" rel="noopener">' + label + (o.price ? " · " + esc(o.price) : "") + '</a>' : ""; }
  var gr = lv === "G" || lv === "R", a = b(one, gr ? L("Grammatik inkl. Nachschlagen kaufen", "Acheter la grammaire avec la référence") : L("Nur " + lv + " kaufen", "Acheter seulement " + lv), false), c = b(all, L("Gesamtpaket kaufen (A2–C1 + Grammatik + Nachschlagen)", "Acheter le pack complet (A2–C1 + grammaire + référence)"), true);
  if (!a && !c) return '<p class="muted">' + L("Der Kauf des Zugangs folgt in Kürze.", "L'achat de l'accès arrive bientôt.") + '</p>';
  return '<div class="row" style="gap:10px;flex-wrap:wrap;margin:8px 0">' + a + c + '</div>' + (c ? '<p class="muted">' + L("Das Gesamtpaket schaltet A2, B1, B2, C1, die komplette Grammatik und den Nachschlage-Bereich frei.", "Le pack complet débloque A2, B1, B2, C1, toute la grammaire et la référence.") + '</p>' : "");
}
function unlockBox(lv){
  var g = lv === "G" || lv === "R";
  return '<h3>' + (lv === "R" ? L("Der Nachschlage-Bereich ist freischaltbar", "La référence est à débloquer") : g ? L("Die Grammatik ist freischaltbar", "La grammaire est à débloquer") : L("Diese Stufe ist freischaltbar", "Ce niveau est à débloquer")) + '</h3><p>' + L("A1 ist kostenlos. Die komplette Grammatik (mit dem Nachschlage-Bereich) und die Stufen A2 bis C1 schaltest du mit deinem persönlichen Lizenzschlüssel frei. Den Schlüssel bekommst du nach dem Kauf per E-Mail.", "A1 est gratuit. La grammaire complète (avec la référence) et les niveaux A2 à C1 se débloquent avec ta clé de licence personnelle. Tu reçois la clé par e-mail après l\'achat.") + '</p>' +
    '<div class="row" style="margin:12px 0"><input class="in" id="dCode" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="' + L("Lizenzschlüssel", "Clé de licence") + '" aria-label="' + L("Lizenzschlüssel", "Clé de licence") + '" style="max-width:360px"><button class="btn go" id="dUn">' + L("Freischalten", "Débloquer") + '</button></div>' +
    '<p id="dUe" class="muted" aria-live="polite"></p>' +
    shopHtml(lv);
}
function bindUnlock(lv){
  var inp = $("#dCode"), btn = $("#dUn"), msg = $("#dUe"); if (!inp || !btn) return;
  function go(){
    if (proBusy || !proNorm(inp.value)) return; proBusy = true; btn.disabled = true; msg.style.color = ""; msg.style.fontWeight = ""; inp.style.borderColor = ""; msg.textContent = L("Prüfe …", "Vérification …");
    proOpen(inp.value, lv.toLowerCase()).then(function(){ proBusy = false; route(); }, function(e){
      proBusy = false; btn.disabled = false; msg.style.color = "#e03131"; msg.style.fontWeight = "700"; inp.style.borderColor = "#e03131";
      msg.textContent = e && e.message === "limit" ? L("Dieser Schlüssel wurde auf zu vielen Geräten benutzt. Bitte melde dich beim Anbieter.", "Cette clé a été utilisée sur trop d'appareils. Contacte le vendeur.") : e && e.message === "bad" ? L("Dieser Schlüssel stimmt nicht oder ist gesperrt. Bitte prüfe die Eingabe.", "Cette clé n'est pas correcte ou est bloquée. Vérifie la saisie.") : e && e.message === "nosupport" ? L("Dieser Browser kann die Freischaltung nicht ausführen. Bitte nutze einen aktuellen Browser.", "Ce navigateur ne peut pas effectuer le déblocage. Utilise un navigateur récent.") : L("Die Inhalte konnten nicht geladen werden. Bitte versuche es später noch einmal.", "Le contenu n'a pas pu être chargé. Réessaie plus tard.");
    });
  }
  btn.onclick = go; inp.onkeydown = function(e){ if (e.key === "Enter") go(); };
}
function lockPage(l){
  var v = lvInfo(l.lv);
  root.innerHTML = crumb([[L("Deutschkurs", "Cours d'allemand"), "#/"], [l.lv + " – " + v[1][I], "#/" + l.lv], [l.t[I]]]) +
    '<section class="lvhead bk" style="--lc:' + v[3] + '"><div class="kap">' + L("Kapitel", "Chapitre") + ' · ' + l.lv + ' – ' + v[1][I] + '</div><h1>' + esc(l.t[I]) + '</h1><p>' + esc(P(l.s || "")) + '</p><div class="orn">🔒</div></section>' +
    '<article class="card les">' + unlockBox(l.lv) + '</article>';
  bindUnlock(l.lv);
}

function route(){
  if (synth) try { synth.cancel(); } catch(e){}
  window.scrollTo(0, 0);
  var h = location.hash.replace(/^#\/?/, ""), m;
  if ((m = h.match(/^l\/([\w-]+)$/))) return lesson(m[1]);
  if ((m = h.match(/^k\/([\w-]+)$/))) return cards(m[1]);
  if ((m = h.match(/^(A1|A2|B1|B2|C1|G|R)$/))) return level(m[1]);
  home();
}
DE.start = function(){
  root = $("#de");
  root.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest(".say"); if (b) say(b.getAttribute("data-s")); var h = e.target.closest && e.target.closest("#hlT"); if (h) { HLON = !HLON; try { localStorage.setItem("de_hl", HLON ? "1" : "0"); } catch(x){} document.documentElement.classList.toggle("nohl", !HLON); h.classList.toggle("on", HLON); h.setAttribute("aria-pressed", HLON); h.textContent = "🖍 " + L("Markierungen", "Surlignage") + ": " + (HLON ? L("an", "oui") : L("aus", "non")); } var t = e.target.closest && e.target.closest("#sayT"); if (t) { SAYON = !SAYON; try { localStorage.setItem("de_say", SAYON ? "1" : "0"); } catch(x){} var y = window.pageYOffset; route(); window.scrollTo(0, y); } });
  window.addEventListener("hashchange", route);
  route();
  proStart();
};
})();
