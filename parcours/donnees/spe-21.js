/* ============================================================
   Parcours de travail, Tle spé, chapitre 21 : synthèse organique
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction

/* ------------------------------------------------------------
   1. EXERCICES PAPIER (feuille Exercices-TSpe4), dans l'ordre de la feuille.
   Le numéro affiché est la place dans cette liste : si un exercice est
   ajouté, retiré ou déplacé, il suffit de faire pareil ici.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   Contrôle : python3 parcours/verifier.py CHEMIN/Cours-TSpe
   ------------------------------------------------------------ */
const EXERCICES = [
  ['choix-protocole', 'Vitesse de formation – Repérer les choix d\'un protocole'],
  ['comparer', 'Vitesse de formation – Comparer des expériences'],
  ['quantites', 'Quantités de matière – Avec des grandeurs variées'],
  ['melange', 'Quantités de matière – Préparer un mélange'],
  ['ester', 'Rendement – Synthèse d\'un ester'],
  ['savon', 'Rendement – Fabriquer un savon'],
  ['exces', 'Améliorer le rendement – Un réactif en excès'],
  ['eliminer', 'Améliorer le rendement – Éliminer un produit'],
  ['reflux', 'Transformation – Le chauffage à reflux'],
  ['etapes', 'Étapes d\'une synthèse – Classer les opérations'],
  ['decanter', 'Traitement – Ampoule à décanter et filtration'],
  ['recristalliser', 'Traitement – Recristallisation'],
  ['ccm', 'Analyse – Suivre une synthèse par CCM'],
  ['fusion-ir', 'Analyse – Température de fusion et spectre infrarouge'],
  ['categories', 'Catégories de réactions – Avec des formules topologiques'],
  ['banque', 'Catégories de réactions – Avec la banque de réactions'],
  ['redox-acide', 'Oxydoréduction et acide-base – Reconnaître le type d\'échange'],
  ['classer', 'Oxydoréduction et acide-base – Classer les étapes d\'une synthèse'],
  ['cetone', 'Protection et déprotection – Protéger une cétone'],
  ['amine', 'Protection et déprotection – Protéger une amine'],
  ['fraise', 'Séquence réactionnelle – Un arôme de fraise'],
  ['chemin', 'Séquence réactionnelle – Trouver le chemin'],
  ['polyethylene', 'Polymères – Polyéthylène et PVC'],
  ['pla', 'Polymères – Un plastique biosourcé'],
  ['utilisation', 'Chimie verte – Utilisation atomique'],
  ['procede', 'Chimie verte – Améliorer un procédé'],
  ['banane', 'L\'arôme de banane'],
  ['paracetamol', 'Le paracétamol'],
  ['ibuprofene', 'L\'ibuprofène, une synthèse plus verte'],
  ['aspirine', 'L\'aspirine, de la synthèse à l\'estomac']
];

/* Écritures répétées */
const HO = 'HO<sup>−</sup>', H = 'H<sup>+</sup>';
const CH2 = 'CH<sub>2</sub>', CH3 = 'CH<sub>3</sub>', H2O = 'H<sub>2</sub>O';

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   palier : 0 indispensable à savoir, 1 indispensable à savoir faire, 2 réussir au bac, 3 aller plus loin.
            Avec un ref, le palier affiché suit le niveau validé dans docs/competences-tspe (1 à 4)
   ref    : numéro dans docs/competences-tspe (donne la fréquence au bac) ; pas de ref : pas de fréquence
   min    : durée estimée ; cours : pages du cours papier ; ex : 'exercice' ou 'exercice:questions'
   q, r   : question « Vérifie-toi » et réponse. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   pq     : pourquoi ce palier (affiché après le tri) ; app : page du site en complément ; av : à savoir avant
   Dans q et r, {nom-exercice} écrit « exercice 12 » avec le bon numéro.
   ------------------------------------------------------------ */
const COMPETENCES = [
/* ---------- Indispensable : à savoir ---------- */
  { id: 'quantites', palier: 0, min: 30, nom: 'Calculer une quantité de matière à partir d\'une masse, d\'un volume ou d\'une concentration',
    cours: 'page 1, I.3', ex: ['quantites', 'melange'],
    q: `Calcule la quantité de matière dans 10,0 mL d'éthanol pur. Données : ${n('ρ = 0,789 g·mL<sup>−1</sup>')} ; ${n('M = 46,1 g·mol<sup>−1</sup>')}. Comment fais-tu à partir d'une masse ? À partir d'une concentration ?`,
    r: 'À partir d\'une masse, puis d\'une concentration :' + l(`n = ${fr('m', 'M')}`, 'n = c × V') + 'Pour un liquide pur, on passe par la masse :' + l('m = ρ × V = 0,789 × 10,0 = 7,89 g', `n = ${fr('7,89', '46,1')}`, 'n = 0,171 mol'),
    pq: 'C\'est la première étape de tout calcul de rendement. Sans elle, le rendement est faux.',
    app: ['synthese-organique', 'module_1b_cours', 'Cours : quantités de matière'], av: [] },
  { id: 'rendement', ref: '21.2', palier: 0, min: 25, nom: 'Définir et calculer un rendement',
    cours: 'page 1, I.2', ex: ['ester', 'savon'],
    q: 'Donne l\'expression du rendement d\'une synthèse en fonction des masses, puis en fonction des quantités de matière. On attend au maximum 15,0 g de produit et on en obtient 9,0 g : calcule le rendement.',
    r: l(`r = ${fr('m<sub>obtenue</sub>', 'm<sub>attendue</sub>')}`, `r = ${fr('n<sub>obtenue</sub>', 'n<sub>attendue</sub>')}`) + l(`r = ${fr('9,0', '15,0')}`, 'r = 0,60, soit 60 %') + 'La quantité attendue se calcule avec l\'avancement maximal, donc avec le réactif limitant.',
    pq: 'C\'est l\'une des questions les plus fréquentes du bac en chimie : la définition doit venir tout de suite.',
    app: ['synthese-organique', 'module_1c_cours', 'Cours : rendement'], av: ['quantites'] },
  { id: 'montages', ref: '21.4', palier: 0, min: 40, nom: 'Reconnaître les montages et justifier les étapes d\'un protocole',
    cours: 'pages 2 et 3, I.4 à I.6', ex: ['reflux', 'etapes', 'decanter', 'recristalliser'],
    q: 'Cite les trois étapes d\'une synthèse. À quoi servent le chauffage à reflux, l\'ampoule à décanter, le sulfate de magnésium anhydre, la filtration sur Büchner et la recristallisation ?',
    r: 'Transformation, traitement, identification.<br>Reflux : chauffer pour accélérer la réaction, sans perdre de matière.<br>Ampoule à décanter : séparer deux liquides non miscibles.<br>Sulfate de magnésium anhydre : sécher une phase organique.<br>Filtration sur Büchner : séparer rapidement un solide d\'un liquide.<br>Recristallisation : purifier un solide.',
    pq: 'C\'est la question la plus fréquente du chapitre : la moitié des sujets environ parle d\'un protocole de synthèse.',
    app: ['synthese-organique', 'module_2b_cours', 'Cours : séparer le produit'], av: [] },
  { id: 'categories', ref: '21.6', palier: 0, min: 40, nom: 'Reconnaître la catégorie d\'une réaction',
    cours: 'pages 5 et 6, II.1', ex: ['categories', 'banque', 'redox-acide', 'classer'],
    q: `Définis substitution, addition et élimination. Que s'échangent les espèces dans une réaction acide-base ? Et dans une oxydoréduction ? Quelle est la catégorie de ${n(`${CH2}=${CH2} + H<sub>2</sub> → ${CH3}−${CH3}`)} ?`,
    r: 'Substitution : un atome ou un groupe est remplacé par un autre.<br>Addition : des atomes s\'ajoutent, une double liaison ou un cycle disparaît.<br>Élimination : deux groupes se détachent, une double liaison ou un cycle apparaît.<br>Acide-base : échange d\'ions ' + H + '.<br>Oxydoréduction : échange d\'électrons.<br>L\'exemple est une addition : la double liaison disparaît.',
    pq: 'Ce sont cinq définitions du cours, demandées très souvent, et c\'est rapide à apprendre.',
    app: ['synthese-organique', 'module_3a_cours', 'Cours : catégories de réactions'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'ameliorer-rendement', ref: '21.3', palier: 1, min: 30, nom: 'Justifier l\'augmentation du rendement (excès, élimination d\'un produit)',
    cours: 'page 1, I.2', ex: ['exces', 'eliminer'],
    q: 'Une réaction est équilibrée. Cite deux façons d\'augmenter son rendement et explique pourquoi elles marchent.',
    r: 'On met un des réactifs en excès, ou on élimine un des produits au fur et à mesure.<br>Dans les deux cas, le quotient de réaction diminue et devient plus petit que la constante d\'équilibre.<br>Le système évolue donc dans le sens direct : il se forme plus de produit.',
    pq: 'Environ un sujet sur quatre le demande : il faut citer la méthode et la justifier avec le quotient de réaction.',
    app: ['synthese-organique', 'module_1_simulation', 'Simulateur : optimiser une synthèse'], av: ['rendement'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'vitesse', ref: '21.1', palier: 2, min: 25, nom: 'Repérer dans un protocole ce qui augmente la vitesse de formation',
    cours: 'page 1, I.1', ex: ['choix-protocole', 'comparer'],
    q: 'Cite trois façons d\'accélérer une synthèse. À quoi reconnaît-on un catalyseur dans un protocole ? Change-t-il le rendement ?',
    r: 'Augmenter la température, augmenter la concentration des réactifs, ajouter un catalyseur.<br>Un catalyseur n\'apparaît pas dans l\'équation de la réaction et il est introduit en petite quantité (« quelques gouttes »).<br>Il ne change pas le rendement : l\'état final est le même, atteint plus vite.',
    pq: 'Les sujets le demandent souvent. Il ne faut pas confondre aller plus vite et obtenir plus de produit.',
    app: ['synthese-organique', 'module_1a_cours', 'Cours : optimiser une synthèse'], av: ['ameliorer-rendement'] },
  { id: 'analyse', ref: '21.5', palier: 2, min: 30, nom: 'Analyser un produit : CCM, température de fusion, spectre',
    cours: 'page 4, I.7', ex: ['ccm', 'fusion-ir'],
    q: 'Comment vois-tu sur une CCM que la réaction est terminée ? Que t\'apprend une température de fusion plus basse que la valeur attendue ? Quelle bande infrarouge disparaît quand un alcool devient un ester ?',
    r: 'La tache du réactif a disparu dans le dépôt du mélange réactionnel, et celle du produit est présente.<br>Une température de fusion plus basse, et étalée, montre que le solide contient des impuretés.<br>La bande large O–H de l\'alcool disparaît, et une bande fine C=O apparaît.',
    pq: 'Les sujets l\'utilisent à la fin d\'une synthèse, une fois les étapes du protocole comprises.',
    app: ['synthese-organique', 'module_2d_cours', 'Cours : identifier le produit'], av: ['montages'] },
  { id: 'sujet-banane', palier: 2, min: 60, nom: 'Traiter un sujet type bac : l\'arôme de banane',
    cours: 'partie I', ex: ['banane'],
    q: 'Refais les questions 5, 6, 9 et 10 de l\'{banane} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le réactif limitant, le rendement, l\'intérêt d\'éliminer l\'eau, puis la position des phases dans l\'ampoule. La question 14 utilise la chimie verte, au palier suivant.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['synthese-organique', 'module_4', 'Exercices guidés'], av: ['categories', 'ameliorer-rendement', 'vitesse', 'analyse'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'protection', ref: '21.7', palier: 3, min: 40, nom: 'Identifier et justifier une protection et une déprotection',
    cours: 'page 6, II.2', ex: ['cetone', 'amine'],
    q: 'Une molécule porte deux groupes qui réagissent avec le même oxydant, et tu ne veux en transformer qu\'un. Que fais-tu ? À quoi reconnais-tu ces étapes dans une synthèse ?',
    r: '1. Protection : on transforme le groupe à conserver en un groupe qui ne réagit pas avec l\'oxydant.<br>2. On fait réagir l\'autre groupe avec l\'oxydant.<br>3. Déprotection : on retrouve le groupe de départ.<br>Un même groupe disparaît au début et réapparaît à la fin : c\'est le signe d\'une protection.',
    pq: 'C\'est rare dans les sujets, et il faut déjà bien reconnaître les groupes et les réactions.',
    app: ['synthese-organique', 'module_3b_cours', 'Cours : protection et synthèse multi-étapes'], av: ['categories'] },
  { id: 'sequence', ref: '21.8', palier: 3, min: 40, nom: 'Élaborer une séquence réactionnelle avec une banque de réactions',
    cours: 'page 6, II.3', ex: ['fraise', 'chemin'],
    q: `Tu as une banque de deux réactions : ${n(`R−${CH2}−OH → R−COOH`)} (oxydation) et ${n(`R−COOH + R′−OH ⇄ R−COO−R′ + ${H2O}`)}. Comment préparer l'éthanoate de méthyle à partir de l'éthanol et du méthanol ?`,
    r: 'On part de la fin : le produit est un ester, qui vient de l\'acide éthanoïque et du méthanol.<br>L\'acide éthanoïque vient de l\'oxydation de l\'éthanol.' + l(`${CH3}−${CH2}−OH → ${CH3}−COOH`, `${CH3}−COOH + ${CH3}−OH ⇄ ${CH3}−COO−${CH3} + ${H2O}`),
    pq: 'La méthode, remonter depuis le produit, demande de l\'entraînement. C\'est au programme, mais rare dans les sujets.',
    app: ['synthese-organique', 'module_3_simulation', 'Atelier : construire une séquence de synthèse'], av: ['categories'] },
  { id: 'chimie-verte', ref: '21.9', palier: 3, min: 35, nom: 'Discuter l\'impact environnemental d\'une synthèse',
    cours: 'page 7, II.5', ex: ['utilisation', 'procede'],
    q: 'Cite quatre critères pour comparer l\'impact environnemental de deux synthèses. Que mesure l\'utilisation atomique ?',
    r: 'La toxicité des réactifs et des solvants, l\'énergie dépensée (température), le nombre d\'étapes, la masse de déchets et ce qu\'on en fait.<br>L\'utilisation atomique mesure la part de la masse des réactifs qui se retrouve dans le produit voulu : plus elle est proche de 100 %, moins il y a de déchets.',
    pq: 'Ces questions s\'appuient sur des documents : elles sont abordables, mais rares dans les sujets.',
    app: ['synthese-organique', 'module_3c_cours', 'Cours : polymères et chimie verte'], av: [] },
  { id: 'polymeres', ref: '21.10', palier: 3, min: 30, nom: 'Trouver le motif d\'un polymère et écrire une polymérisation',
    cours: 'page 7, II.4', ex: ['polyethylene', 'pla'],
    q: `Le polystyrène est obtenu à partir du styrène ${n(`${CH2}=CH−C<sub>6</sub>H<sub>5</sub>`)}. Écris l'équation de la polymérisation et donne le motif.`,
    r: 'La double liaison s\'ouvre et chaque molécule se lie à deux voisines :' + l(`p ${CH2}=CH−C<sub>6</sub>H<sub>5</sub> → −(${CH2}−CH(C<sub>6</sub>H<sub>5</sub>))<sub>p</sub>−`) + `Motif : ${n(`−${CH2}−CH(C<sub>6</sub>H<sub>5</sub>)−`)}.`,
    pq: 'C\'est au programme, mais les sujets n\'en parlent presque pas : à faire quand le reste est acquis.',
    app: ['synthese-organique', 'module_3c_cours', 'Cours : polymères et chimie verte'], av: [] },
  { id: 'sujet-paracetamol', palier: 3, min: 60, nom: 'Traiter un sujet long : le paracétamol',
    cours: 'tout le chapitre', ex: ['paracetamol'],
    q: 'Refais les questions 5, 8, 9 et 13 de l\'{paracetamol} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la masse attendue, le volume d\'eau de la recristallisation, le rendement, puis l\'avantage d\'une réaction sélective.',
    pq: 'Sa dernière partie demande la protection et la chimie verte : ce sujet suppose que tout le chapitre est vu.',
    app: null, av: ['analyse', 'protection', 'chimie-verte'] },
  { id: 'sujet-ibuprofene', palier: 3, min: 60, nom: 'Traiter un sujet long : l\'ibuprofène, une synthèse plus verte',
    cours: 'partie II', ex: ['ibuprofene'],
    q: 'Refais les questions 2, 8, 9 et 14 de l\'{ibuprofene} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : les catégories de réactions, la masse obtenue avec le rendement global, l\'utilisation atomique, puis la synthèse proposée.',
    pq: 'Il réunit protection, séquence, polymères et chimie verte : c\'est le sujet le plus complet sur la partie II du cours.',
    app: null, av: ['protection', 'sequence', 'chimie-verte', 'polymeres'] },
  { id: 'sujet-aspirine', palier: 3, min: 60, nom: 'Traiter un sujet long sur plusieurs chapitres : l\'aspirine',
    cours: 'partie I, plus titrage, force des acides et cinétique', ex: ['aspirine'],
    q: 'Refais les questions 3, 7, 10 et 13 de l\'{aspirine} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le rendement, la masse d\'aspirine du comprimé, la forme qui prédomine dans l\'estomac et dans l\'intestin, puis le temps de demi-réaction.',
    pq: 'Ce sujet demande aussi trois autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['categories', 'vitesse', 'analyse'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'quantites', 'rendement', 'montages', 'categories',
  'ameliorer-rendement',
  'vitesse', 'analyse',
  'protection', 'sequence', 'chimie-verte'
];

PARCOURS.lancer({
  titre: 'Synthèse organique', chapitre: 'Chimie, Tle spé, chapitre 21', numero: 21,
  cle: 'synthese-organique-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
