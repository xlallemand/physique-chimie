/* ============================================================
   Parcours de travail, Tle spé, chapitre 14 : circuit RC
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : la feuille reprise dans l'application circuit-rc, dans l'ordre de la feuille.
   Le numéro affiché est la place dans cette liste : si un exercice est
   ajouté, retiré ou déplacé, il suffit de faire pareil ici.
   [nom court utilisé plus bas, titre dans l'application, titre affiché si différent, repère à la place du numéro]
   Contrôle : python3 parcours/verifier.py
   ------------------------------------------------------------ */
const EXERCICES = [
  ['eclairs', 'Formation des éclairs'],
  ['charges-armatures', 'Les charges des armatures'],
  ['reconnaitre', 'Reconnaître un condensateur'],
  ['duree-charge', 'Durée de charge maximale'],
  ['condensateur-flash', 'Le condensateur d\'un flash'],
  ['capteur-pression', 'Capteur capacitif de pression'],
  ['charge', 'Équation différentielle de la charge'],
  ['decharge', 'Équation différentielle de la décharge'],
  ['lire-expression', 'Lire l\'expression de u<sub>C</sub>(t)'],
  ['constantes', 'Charge : constantes A et B'],
  ['trois-voies', 'Interrupteur trois voies'],
  ['constante-k', 'Constante d\'intégration K'],
  ['capacite-inconnue', 'Capacité inconnue'],
  ['decharge-tau', 'Décharge : τ et 5τ', 'Décharge d\'un condensateur'],
  ['flash', 'Le flash d\'un appareil photo'],
  ['alarme', 'Alarme d\'appartement'],
  ['defibrillateur', 'Défibrillateur cardiaque'],
  ['airbag', 'L\'airbag (bac 2022, Amérique du Sud)', 'L\'airbag, Amérique du Sud 2022', 'Sujet de bac']
];

/* Écritures répétées */
const uC = 'u<sub>C</sub>', uR = 'u<sub>R</sub>', dU = fr('d' + uC, 'dt'), e = 'e<sup>−t/τ</sup>';

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   palier : 0 indispensable à savoir, 1 indispensable à savoir faire, 2 réussir au bac, 3 aller plus loin.
            Avec un ref, le palier affiché suit le niveau validé dans docs/competences-tspe (1 à 4) ; ajouter
            force: true pour imposer celui écrit ici
   ref    : numéro dans docs/competences-tspe (donne la fréquence au bac) ; refAvec : précision si deux
            compétences sont comptées ensemble ; pas de ref : pas de fréquence
   min    : durée estimée ; cours : pages du cours papier ; ex : 'exercice' ou 'exercice:questions'
            ([] si la feuille n'a pas d'exercice dessus)
   q, r   : question « Vérifie-toi » et réponse. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   pq     : pourquoi ce palier (affiché après le tri) ; app : page du site en complément ; av : à savoir avant
   Dans q et r, {nom-exercice} écrit « exercice 17 » avec le bon numéro.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'intensite-charge', ref: '14.1', palier: 0, min: 10, nom: 'Connaître l\'expression de l\'intensité en fonction de la charge électrique',
    cours: 'page 1, I.1', ex: [],
    q: 'Donne l\'expression de l\'intensité i en fonction de la charge q, en régime variable, avec les unités.',
    r: l('i = ' + fr('dq', 'dt')) + 'i en ampères (A), q en coulombs (C), t en secondes (s).',
    pq: 'C\'est une définition du cours. Elle sert à relier l\'intensité à la tension du condensateur.',
    app: ['circuit-rc', 'module_1_questions', 'Questions : lois des circuits'], av: [] },
  { id: 'charge-condensateur', ref: '14.2', palier: 0, min: 25, nom: 'Décrire un condensateur et connaître l\'expression de sa charge en fonction de la tension à ses bornes',
    cours: 'page 3, II.2', ex: ['eclairs', 'charges-armatures', 'reconnaitre', 'condensateur-flash'],
    q: 'De quoi est fait un condensateur ? Calcule la charge d\'un condensateur de 100 µF soumis à une tension de 5,0 V.',
    r: 'Deux armatures conductrices séparées par un isolant. Elles portent des charges opposées, q et −q.' + l('q = C × ' + uC, 'q = 100 × 10<sup>−6</sup> × 5,0', 'q = 5,0 × 10<sup>−4</sup> C'),
    pq: 'C\'est une définition et une formule du cours. Sans elles, on ne peut pas mettre le circuit en équation.',
    app: ['circuit-rc', 'module_2a_cours', 'Cours : le condensateur'], av: [] },
  { id: 'intensite-tension', ref: '14.3', palier: 0, min: 15, nom: 'Connaître l\'expression de l\'intensité en fonction de la tension aux bornes du condensateur',
    cours: 'page 3, II.2, et résumé page 4', ex: ['decharge-tau:question 1.a'],
    q: `Retrouve l'expression de l'intensité i en fonction de la tension ${uC}, à partir de deux relations du cours. Que vaut i quand ${uC} est constante ?`,
    r: l('i = ' + fr('dq', 'dt') + ' et q = C × ' + uC, 'C est constante, donc i = C × ' + dU) + `Si ${uC} est constante, i = 0 : le condensateur se comporte comme un interrupteur ouvert.`,
    pq: 'C\'est une formule du cours, et sans elle on ne peut pas établir l\'équation différentielle.',
    app: ['circuit-rc', 'module_2a_cours', 'Cours : le condensateur'], av: ['intensite-charge', 'charge-condensateur'] },
  { id: 'temps-caracteristique', ref: '14.9', palier: 0, min: 15, nom: 'Connaître l\'expression du temps caractéristique et ce qu\'il signifie',
    cours: 'page 6, III.1.d, et page 8, III.2.d', ex: ['decharge-tau:question 3'],
    q: 'Calcule le temps caractéristique pour R = 10 kΩ et C = 100 µF. Où en est la charge du condensateur au bout de cette durée ? Quand peut-on dire que la charge est terminée ?',
    r: l('τ = R × C', 'τ = 10 × 10<sup>3</sup> × 100 × 10<sup>−6</sup>', 'τ = 1,0 s') + `À t = τ, ${uC} atteint 63 % de sa valeur finale. La charge est considérée comme terminée à t = 5τ, soit 5,0 s.`,
    pq: 'C\'est une définition et une formule du cours : tu en as besoin pour lire une courbe comme pour calculer.',
    app: ['circuit-rc', 'module_3d_cours', 'Cours : temps caractéristique τ'], av: [] },
  { id: 'geometrie', ref: '14.4', palier: 0, min: 15, nom: 'Connaître l\'effet de la géométrie sur la capacité et les ordres de grandeur',
    cours: 'page 4, II.3.a et b', ex: ['capteur-pression:question 4'],
    q: 'Comment varie la capacité si on augmente la surface des armatures ? Si on les éloigne ? Donne l\'ordre de grandeur des capacités usuelles.',
    r: 'Plus la surface est grande, plus la capacité est grande.<br>Plus la distance entre les armatures est grande, plus la capacité est faible.<br>Les capacités usuelles vont du nanofarad (10<sup>−9</sup> F) au microfarad (10<sup>−6</sup> F).',
    pq: 'C\'est une connaissance du cours, courte à apprendre, qui rapporte des points sans calcul.',
    app: ['circuit-rc', 'module_2b_cours', 'Cours : capteurs capacitifs'], av: ['charge-condensateur'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'mailles', ref: '14.6', palier: 1, min: 25, nom: 'Appliquer la loi des mailles et la loi d\'Ohm au circuit RC',
    cours: 'page 2, I.3, et page 3, II.1', ex: ['charge:questions 1 et 2', 'decharge:questions 1 et 2', 'trois-voies'],
    q: 'Écris la loi des mailles du circuit RC pendant la charge, puis pendant la décharge. Exprime la tension aux bornes de la résistance en fonction de l\'intensité.',
    r: l('Charge : ' + uR + ' + ' + uC + ' = E', 'Décharge : ' + uR + ' + ' + uC + ' = 0', 'Loi d\'Ohm : ' + uR + ' = R × i'),
    pq: 'C\'est la première ligne de toute l\'étude du circuit. Si elle est fausse, tout le reste l\'est.',
    app: ['circuit-rc', 'module_1_questions', 'Questions : lois des circuits'], av: [] },
  { id: 'etablir', ref: '14.7', palier: 1, min: 20, nom: 'Établir l\'équation différentielle de la charge ou de la décharge',
    cours: 'page 5, III.1.b, et page 7, III.2.b', ex: ['charge:question 3', 'decharge:question 3', 'decharge-tau:question 1.b'],
    q: `Établis l'équation différentielle vérifiée par ${uC} pendant la charge.`,
    r: l(uR + ' + ' + uC + ' = E', 'R × i + ' + uC + ' = E', 'RC × ' + dU + ' + ' + uC + ' = E', dU + ' + ' + fr('1', 'RC') + ' × ' + uC + ' = ' + fr('E', 'RC')),
    pq: 'Ton cours le dit : cette partie est à savoir refaire en entier. Les questions suivantes d\'un sujet s\'appuient dessus.',
    app: ['circuit-rc', 'module_3b_cours', 'Cours : charge d\'un condensateur'], av: ['mailles', 'intensite-tension'] },
  { id: 'resoudre', ref: '14.8', refAvec: 'résoudre et vérifier sont comptés ensemble', palier: 1, min: 25, nom: 'Résoudre l\'équation différentielle',
    cours: 'page 5, III.1.c, et page 7, III.2.c', ex: ['lire-expression:questions 2 et 3', 'flash:questions 1 à 3'],
    q: 'Résous l\'équation différentielle que tu as établie pour la charge. Le condensateur est déchargé au départ.',
    r: l('L\'équation est de la forme y′ = a × y + b', uC + ' = A × ' + e + ' + E', uC + '(0) = 0 donc A + E = 0', 'A = −E', uC + ' = E × (1 − ' + e + ')'),
    pq: 'Ton cours le dit : cette partie est à savoir refaire en entier, avec l\'équation différentielle.',
    app: ['circuit-rc', 'module_3_maths_cours', 'Cours : outils mathématiques'], av: ['etablir'] },
  { id: 'verifier-solution', ref: '14.8', refAvec: 'résoudre et vérifier sont comptés ensemble', palier: 1, min: 30, nom: 'Vérifier qu\'une expression est solution et trouver la constante',
    cours: 'page 6, remarque « en sujet de bac »', ex: ['constante-k', 'constantes:questions 3 à 5', 'decharge-tau:question 2'],
    q: `Écris l'équation différentielle de la décharge. Vérifie que ${n(uC + ' = A × ' + e)} est solution. Trouve A si la tension de départ est E.`,
    r: l(dU + ' + ' + fr('1', 'τ') + ' × ' + uC + ' = 0', dU + ' = −' + fr('A', 'τ') + ' × ' + e, '−' + fr('A', 'τ') + ' × ' + e + ' + ' + fr('A', 'τ') + ' × ' + e + ' = 0', 'C\'est bien une solution.', uC + '(0) = A × e<sup>0</sup> = A', 'A = E'),
    pq: 'C\'est la façon dont les sujets font souvent trouver la tension. La méthode est toujours la même : dériver, remplacer, conclure.',
    app: ['circuit-rc', 'module_3c_cours', 'Cours : vérifier une solution'], av: ['etablir'] },
  { id: 'lire-tau', ref: '14.10', palier: 1, min: 15, nom: 'Lire le temps caractéristique sur une courbe',
    cours: 'page 6, III.1.d, et page 8, III.2.d', ex: ['capacite-inconnue'],
    q: 'Donne deux méthodes pour lire le temps caractéristique sur une courbe de charge. Qu\'est-ce qui change pour une décharge ?',
    r: `Charge : lire la date où ${uC} atteint 63 % de E, ou celle où la tangente à l'origine coupe l'asymptote ${n(uC + ' = E')}.<br>Décharge : lire la date où il reste 37 % de E, ou celle où la tangente à l'origine coupe l'axe des temps.`,
    pq: 'La méthode est courte et ne change jamais. Elle sert ensuite à trouver une résistance ou une capacité.',
    app: ['circuit-rc', 'module_3_simulation', 'Simulateur : charge et décharge'], av: ['temps-caracteristique'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'exploiter', ref: '14.11', palier: 2, min: 30, nom: 'Calculer une tension, une date ou un composant',
    cours: 'pages 5 et 7, expressions encadrées', ex: ['alarme', 'flash:questions 4 et 5'],
    q: `Un condensateur chargé sous 10 V se décharge avec un temps caractéristique de 1,0 s. À quelle date ${uC} vaut-elle 2,0 V ?`,
    r: l('10 × ' + e + ' = 2,0', e + ' = 0,20', '−' + fr('t', 'τ') + ' = ln(0,20)', 't = −1,0 × ln(0,20)', 't = 1,6 s'),
    pq: 'Les sujets le demandent, mais il faut d\'abord connaître le temps caractéristique et l\'expression de la tension.',
    app: ['circuit-rc', 'module_3e_cours', 'Cours : date pour atteindre une tension'], av: ['temps-caracteristique', 'resoudre'] },
  { id: 'capteur', ref: '14.5', palier: 2, min: 15, nom: 'Expliquer un capteur capacitif et exploiter son étalonnage',
    cours: 'page 4, II.3', ex: ['capteur-pression:questions 1 à 3'],
    q: 'Un capteur de pression est un condensateur dont une armature est souple. La pression augmente : comment varie sa capacité ? Explique.',
    r: 'La pression rapproche l\'armature souple de l\'autre : la distance diminue, donc la capacité augmente.',
    pq: 'C\'est une application du cours. Elle rapporte des points, mais on peut réussir le reste sans elle.',
    app: ['circuit-rc', 'module_2_simulation', 'Animation : capteurs capacitifs'], av: ['geometrie'] },
  { id: 'intensite-initiale', palier: 2, min: 10, nom: 'Calculer l\'intensité au début d\'une charge ou d\'une décharge',
    cours: 'page 3, II.1, et pages 5 et 7, loi des mailles', ex: ['defibrillateur:question 5'],
    q: 'Un condensateur chargé sous 10 V se décharge dans une résistance de 1,0 kΩ. Calcule la valeur de l\'intensité au début de la décharge. Comment évolue-t-elle ensuite ?',
    r: 'Au début, la tension aux bornes du condensateur est encore de 10 V.' + l('Loi des mailles : ' + uR + ' = −' + uC, 'donc, sans le signe, R × i = 10 V', 'i = ' + fr('10', '1,0 × 10<sup>3</sup>'), 'i = 1,0 × 10<sup>−2</sup> A') + 'Elle diminue ensuite et tend vers 0.',
    pq: 'Cela demande d\'enchaîner la loi des mailles et la loi d\'Ohm à un instant précis : il faut d\'abord les maîtriser.',
    app: ['circuit-rc', 'module_3_questions', 'Questions : charge et décharge'], av: ['mailles'] },
  { id: 'sujet-defibrillateur', palier: 2, min: 30, nom: 'Traiter un problème complet : le défibrillateur',
    cours: 'page 7, III.2, et page 8, III.2.d', ex: ['defibrillateur:questions 1 à 4'],
    q: 'Refais les questions 1, 3 et 4 de l\'{defibrillateur} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'équation différentielle, la méthode de lecture sur la courbe, puis la résistance avec son unité.',
    pq: 'Ce problème réunit toute la charge : on le garde pour quand les indispensables sont acquis.',
    app: ['circuit-rc', 'module_4', 'Exercices guidés'], av: ['etablir', 'resoudre', 'verifier-solution', 'lire-tau'] },
  { id: 'sujet-airbag', palier: 2, min: 45, nom: 'Traiter un sujet de bac : l\'airbag, partie sur le circuit RC',
    cours: 'parties II.3 et III', ex: ['airbag:partie 1'],
    q: 'Dans la partie 1 du sujet, refais les questions 1.3, 1.4 et 1.5 sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'équation et sa solution, le choix justifié des courbes, puis l\'estimation de la résistance.',
    pq: 'Un sujet de bac réunit le circuit et les capteurs : on le garde pour quand les indispensables sont acquis.',
    app: ['circuit-rc', 'module_4', 'Exercices guidés, sujet « L\'airbag » (A)'], av: ['etablir', 'verifier-solution', 'lire-tau', 'capteur'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'courant-constant', palier: 3, min: 15, nom: 'Étudier une charge à courant constant',
    cours: 'page 1, I.1, et page 3, II.2', ex: ['duree-charge'],
    q: `Un condensateur déchargé reçoit un courant constant I. Exprime ${uC} en fonction du temps. Quelle est l'allure de la courbe ?`,
    r: l('q = I × t', uC + ' = ' + fr('q', 'C'), uC + ' = ' + fr('I', 'C') + ' × t') + 'C\'est une droite qui passe par l\'origine : ce n\'est plus une exponentielle.',
    pq: 'C\'est une situation inhabituelle : le cours étudie la charge avec une tension constante. Rien d\'autre ne s\'appuie dessus.',
    app: null, av: ['intensite-charge', 'charge-condensateur'] },
  { id: 'deja-charge', palier: 3, min: 20, nom: 'Étudier la charge d\'un condensateur déjà chargé au départ',
    cours: 'page 7, remarque « en sujet de bac »', ex: [],
    q: `Un condensateur porte déjà une tension U<sub>0</sub> quand on le branche au générateur de tension E, à travers R. Trouve l'expression de ${uC} en fonction du temps.`,
    r: l(uC + ' = A × ' + e + ' + E', uC + '(0) = U<sub>0</sub> donc A + E = U<sub>0</sub>', 'A = U<sub>0</sub> − E', uC + ' = (U<sub>0</sub> − E) × ' + e + ' + E'),
    pq: 'C\'est une variante plus difficile de la charge habituelle : à garder pour quand la charge simple est acquise.',
    app: ['circuit-rc', 'module_3c_cours', 'Cours : vérifier une solution'], av: ['resoudre', 'verifier-solution'] },
  { id: 'unite-tau', palier: 3, min: 10, nom: 'Démontrer l\'unité du temps caractéristique',
    cours: 'page 5, question « Quelle est l\'unité »', ex: ['lire-expression:question 1'],
    q: 'Donne l\'expression du temps caractéristique en fonction de la résistance et de la capacité, puis démontre qu\'il s\'exprime en secondes.',
    r: l('τ = R × C', 'R = ' + fr('u', 'i') + ' donc R est en V·A<sup>−1</sup>', 'i = C × ' + dU + ' donc C est en A·s·V<sup>−1</sup>', 'V·A<sup>−1</sup> × A·s·V<sup>−1</sup> = s'),
    pq: 'Connaître l\'unité suffit pour la plupart des questions. La démontrer demande plus de recul.',
    app: ['circuit-rc', 'module_3d_cours', 'Cours : temps caractéristique τ'], av: ['temps-caracteristique', 'intensite-tension'] },
  { id: 'energie', ref: '14.12', palier: 3, min: 10, nom: 'Calculer l\'énergie stockée dans un condensateur (relation donnée)',
    cours: 'pas dans le cours : la relation est donnée dans l\'énoncé', ex: [],
    q: `Un condensateur de 100 µF est chargé sous 300 V. Calcule l'énergie stockée, puis celle qui reste quand la tension est tombée à 150 V. Donnée : ${n('W = ' + fr('1', '2') + ' × C × ' + uC + '<sup>2</sup>')}.`,
    r: l('W = 0,5 × 100 × 10<sup>−6</sup> × 300<sup>2</sup> = 4,5 J', 'W′ = 0,5 × 100 × 10<sup>−6</sup> × 150<sup>2</sup> = 1,1 J') + 'La tension est divisée par 2, l\'énergie par 4.',
    pq: 'La relation n\'est pas à connaître : l\'énoncé la donne quand il en a besoin.',
    app: null, av: ['exploiter'] },
  { id: 'sujet-airbag-complet', palier: 3, min: 60, nom: 'Traiter un sujet de bac sur plusieurs chapitres : la suite de l\'airbag',
    cours: 'plus les chapitres sur le mouvement, les gaz et les quantités de matière', ex: ['airbag:parties 2 et 3'],
    q: 'Dans la partie 2 du sujet, refais les questions 2.2 et 2.3 sans regarder ta première rédaction.',
    r: 'Compare avec la correction : le sens de l\'accélération par rapport à la vitesse, puis sa valeur maximale lue sur la courbe.',
    pq: 'Cette partie du sujet demande d\'autres chapitres : c\'est un entraînement de fin d\'année.',
    app: ['circuit-rc', 'module_4', 'Exercices guidés, sujet « L\'airbag » (A)'], av: ['sujet-airbag'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'charge-condensateur', 'intensite-tension', 'temps-caracteristique',
  'etablir', 'lire-tau',
  'exploiter', 'capteur',
  'deja-charge'
];

PARCOURS.lancer({
  titre: 'Circuit RC', chapitre: 'Physique, Tle spé, chapitre 14', numero: 14,
  cle: 'circuit-rc-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
