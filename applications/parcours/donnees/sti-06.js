/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 6 : principe fondamental de la dynamique
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { l, fr } = PARCOURS;      // l : un calcul par ligne ; fr : fraction

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille progressive du chapitre (énoncé et correction en PDF dans exercices-sti2d/),
   dans l'ordre de la feuille. Le numéro affiché est la place dans cette liste : si un exercice est
   ajouté, retiré ou déplacé, il suffit de faire pareil ici.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   Contrôle : python3 parcours/verifier.py
   ------------------------------------------------------------ */
const EXERCICES = [
  ['poids', 'Poids et masse'],
  ['bilan', 'Faire un bilan des forces'],
  ['acceleration', 'Calculer une accélération'],
  ['derivee', 'Accélération et dérivée'],
  ['principe', 'Appliquer le principe fondamental'],
  ['somme', 'Somme des forces et mouvement'],
  ['voiture', 'Force motrice d\'une voiture'],
  ['trottinette', 'Trottinette électrique'],
  ['parachute', 'Descente en parachute'],
  ['metro', 'Métro automatique']
];

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   palier : 0 indispensable à savoir, 1 indispensable à savoir faire, 2 réussir au bac, 3 aller plus loin.
            Avec un ref, le palier affiché suit le niveau validé dans docs/competences-sti2d (1 à 4) ;
            ce qu'il faut savoir avant (av) monte au moins au palier de ce qui en dépend
   ref    : numéro dans docs/competences-sti2d (donne la fréquence au bac) ; pas de ref : pas de fréquence
   min    : durée estimée ; cours : endroit du cours papier ; ex : 'exercice' ou 'exercice:questions'
            ([] si la feuille n'a pas d'exercice dessus : la compétence reste affichée)
   q, r   : question « Vérifie-toi » et réponse. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   pq     : pourquoi ce palier (affiché après le tri) ; app : page du site en complément ; av : à savoir avant
   Dans q et r, {nom-exercice} écrit « exercice 9 » avec le bon numéro.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'referentiel', ref: '6.1', palier: 0, min: 10, nom: 'Définir un référentiel et un référentiel galiléen',
    cours: 'page 1, « Référentiel »', ex: [],
    q: 'Qu\'est-ce qu\'un référentiel ? Et un référentiel galiléen ? Lequel choisis-tu pour étudier une voiture ? Et un satellite ?',
    r: 'C\'est un solide de référence par rapport auquel on étudie le mouvement.<br>Il est galiléen si le principe d\'inertie y est vérifié.<br>Voiture : référentiel terrestre. Satellite : référentiel géocentrique.',
    pq: 'C\'est une définition du cours, à citer avant d\'appliquer le principe fondamental.',
    app: ['principe-dynamique', 'module_1_cours', 'Cours : référentiel et nature du mouvement'], av: [] },
  { id: 'poids', ref: '6.3', palier: 0, min: 15, nom: 'Connaître l\'expression du poids en fonction de la masse et de l\'intensité de la pesanteur ; le représenter',
    cours: 'page 1, « Faire un bilan des forces »', ex: ['poids'],
    q: 'Calcule le poids d\'un objet de 2,0 kg (g = 9,81 N·kg<sup>−1</sup>). Comment le représente-t-on ?',
    r: `${l('P = m × g', 'P = 2,0 × 9,81', 'P = 20 N')}C'est une flèche verticale, vers le bas, qui part du centre de gravité de l'objet.`,
    pq: 'C\'est une formule du cours, présente dans presque tous les bilans de forces.',
    app: ['principe-dynamique', 'module_5', 'Exercices du chapitre'], av: [] },
  { id: 'principe', ref: '6.4', palier: 0, min: 15, nom: 'Énoncer et écrire le principe fondamental de la dynamique',
    cours: 'page 1, « Principe fondamental de la dynamique »', ex: ['principe:questions a et b'],
    q: 'Énonce le principe fondamental de la dynamique, avec les unités. Une voiture de 1000 kg a une accélération de 1,5 m·s<sup>−2</sup> : calcule la somme des forces.',
    r: `Dans un référentiel galiléen, la somme des forces extérieures est égale à la masse multipliée par l'accélération.${l('ΣF = m × a', 'ΣF = 1000 × 1,5', 'ΣF = 1,5 × 10<sup>3</sup> N')}F en newtons, m en kilogrammes, a en m·s<sup>−2</sup>.`,
    pq: 'C\'est la loi centrale du chapitre : tout le reste s\'appuie dessus.',
    app: ['principe-dynamique', 'module_4a_cours', 'Cours : principe fondamental de la dynamique'], av: ['referentiel'] },
  { id: 'inertie', ref: '6.6', palier: 0, min: 10, nom: 'Énoncer et utiliser le principe d\'inertie',
    cours: 'page 1, « Cas particulier : principe d\'inertie »', ex: ['somme:question b'],
    q: 'Une voiture roule en ligne droite à vitesse constante. Que peux-tu dire de la somme des forces ? Et si la voiture est garée ?',
    r: 'Dans les deux cas, la somme des forces est nulle : les forces se compensent.<br>Si la somme des forces est nulle, l\'objet est immobile ou en mouvement rectiligne uniforme, et réciproquement.',
    pq: 'C\'est une loi du cours, très utile : elle donne la valeur d\'une force sans calculer d\'accélération.',
    app: ['principe-dynamique', 'module_4b_cours', 'Cours : principe d\'inertie'], av: ['principe'] },
  { id: 'acceleration', ref: '6.7', palier: 0, min: 20, nom: 'Connaître l\'expression de l\'accélération en fonction de la vitesse et du temps',
    cours: 'page 1, « Accélération »', ex: ['acceleration:questions a, b et c', 'derivee'],
    q: 'Une voiture passe de 0 à 72 km·h<sup>−1</sup> en 8,0 s. Calcule son accélération. Un autre mobile a pour vitesse v(t) = 3t<sup>2</sup> : trouve son accélération.',
    r: `${l(`v = ${fr('72', '3,6')} = 20 m·s<sup>−1</sup>`, `a = ${fr('Δv', 'Δt')}`, `a = ${fr('20 − 0', '8,0')}`, 'a = 2,5 m·s<sup>−2</sup>')}Quand on a l'expression de la vitesse, on dérive.${l(`a(t) = ${fr('dv', 'dt')}`, 'a(t) = 6t')}`,
    pq: 'C\'est une définition et une formule du cours, demandées souvent au bac.',
    app: ['principe-dynamique', 'module_3a_cours', 'Cours : définition de l\'accélération'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'mouvement', ref: '6.8', palier: 1, min: 20, nom: 'Reconnaître un mouvement (uniforme, accéléré, ralenti) à partir d\'une courbe',
    cours: 'page 1, « Accélération »', ex: ['derivee', 'trottinette:questions 1 et 3'],
    q: 'La courbe de la vitesse d\'un train monte en ligne droite, devient horizontale, puis redescend. Décris les trois phases et donne le signe de l\'accélération.',
    r: 'Phase 1 : la vitesse augmente, mouvement accéléré, a positive.<br>Phase 2 : la vitesse est constante, mouvement uniforme, a nulle.<br>Phase 3 : la vitesse diminue, mouvement ralenti, a négative.',
    pq: 'C\'est un geste de base : beaucoup de sujets commencent par une courbe de vitesse.',
    app: ['principe-dynamique', 'module_3f_cours', 'Cours : lire l\'accélération sur un graphique'], av: ['acceleration'] },
  { id: 'bilan', ref: '6.2', palier: 1, min: 25, nom: 'Faire le bilan des forces et les représenter sur un schéma',
    cours: 'page 1, « Faire un bilan des forces », et la fiche sur les forces', ex: ['bilan', 'voiture:question a'],
    q: 'Une caisse est tirée par une corde sur un sol horizontal, avec des frottements. Fais le bilan des forces. Où part chaque flèche ?',
    r: 'À distance : le poids, depuis le centre de gravité, vers le bas.<br>De contact : la réaction normale du sol, vers le haut ; la force de frottement, opposée au mouvement ; la tension de la corde, depuis le point d\'attache.',
    pq: 'C\'est un geste de base, demandé très souvent : une force oubliée rend tout le calcul faux.',
    app: ['bilan-forces', 'module_1a_cours', 'Cours : bilan des forces'], av: ['poids'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'forces-acceleration', ref: '6.5', palier: 2, min: 25, nom: 'Passer des forces à l\'accélération, ou de l\'accélération aux forces',
    cours: 'page 1, « Utilisation du principe fondamental de la dynamique »', ex: ['principe:questions c et d', 'somme', 'voiture'],
    q: 'Une voiture de 1000 kg démarre avec une accélération de 2,0 m·s<sup>−2</sup>. Les frottements valent 400 N. Calcule la force motrice.',
    r: `On projette sur l'axe du mouvement.${l('F<sub>m</sub> − f = m × a', 'F<sub>m</sub> = m × a + f', 'F<sub>m</sub> = 1000 × 2,0 + 400', 'F<sub>m</sub> = 2,4 × 10<sup>3</sup> N')}`,
    pq: 'C\'est la question centrale des sujets, une fois le bilan des forces et la loi maîtrisés.',
    app: ['principe-dynamique', 'module_4d_cours', 'Cours : méthode type'], av: ['principe', 'acceleration', 'bilan'] },
  { id: 'equation', ref: '6.9', palier: 2, min: 25, nom: 'Établir l\'équation différentielle de la vitesse d\'une chute avec frottement',
    cours: 'page 1, « Principe fondamental de la dynamique » et « Accélération »', ex: ['parachute:question 3'],
    q: 'Une bille de masse m tombe dans un liquide. Le frottement vaut k × v. Établis l\'équation vérifiée par la vitesse. Que vaut l\'accélération quand la vitesse limite est atteinte ?',
    r: `Axe vertical vers le bas :${l('m × a = m × g − k × v', `m × ${fr('dv', 'dt')} = m × g − k × v`, `${fr('dv', 'dt')} = g − ${fr('k', 'm')} × v`)}À la vitesse limite, la vitesse ne change plus : l'accélération est nulle.`,
    pq: 'Les sujets le demandent parfois, en lien avec les maths. Il faut d\'abord savoir appliquer la loi avec deux forces.',
    app: ['principe-dynamique', 'module_3e_cours', 'Cours : accélération et forces'], av: ['forces-acceleration'] },
  { id: 'sujet-trottinette', palier: 2, min: 40, nom: 'Traiter un sujet type bac : la trottinette électrique',
    cours: 'page 1 en entier', ex: ['trottinette'],
    q: 'Refais les questions 3, 5 et 6 de l\'{trottinette} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : une accélération par phase, avec son signe, puis la force motrice en tenant compte des frottements.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['principe-dynamique', 'module_4_questions', 'Questions : principe fondamental'], av: ['mouvement', 'forces-acceleration', 'inertie'] },
  { id: 'sujet-parachute', palier: 2, min: 40, nom: 'Traiter un sujet type bac : la descente en parachute',
    cours: 'page 1 en entier', ex: ['parachute'],
    q: 'Refais les questions 3, 5 et 7 de l\'{parachute} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'équation obtenue avec les deux forces, l\'accélération à partir de la vitesse lue, puis la vitesse limite quand l\'accélération est nulle.',
    pq: 'Un sujet complet mêle la courbe, les forces et l\'équation : on le garde pour quand les indispensables sont acquis.',
    app: ['principe-dynamique', 'module_4d_cours', 'Cours : méthode type'], av: ['poids', 'equation'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-metro', palier: 3, min: 45, nom: 'Traiter un sujet long : le métro automatique',
    cours: 'page 1, plus les chapitres 1, 2 et 4', ex: ['metro'],
    q: 'Refais les questions 2, 5 et 6 de l\'{metro} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la force motrice au démarrage, l\'intensité et les pertes dans le rail, puis la force à vitesse constante, égale aux frottements.',
    pq: 'Ce sujet reprend aussi la puissance, les pertes et les batteries : il suppose que tout le reste est solide.',
    app: null, av: ['forces-acceleration', 'inertie'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['poids', 'principe', 'acceleration', 'mouvement', 'bilan', 'forces-acceleration', 'equation', 'sujet-metro'];

PARCOURS.lancer({
  titre: 'Principe fondamental de la dynamique', chapitre: 'Physique, Tle STI2D, chapitre 6', numero: 6,
  cle: 'principe-dynamique-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
