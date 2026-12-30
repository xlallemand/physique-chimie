/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 15 : oxydoréduction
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
  ['demi-equations', 'Demi-équations'],
  ['equation', 'Équation d\'une réaction'],
  ['h-eau', 'Demi-équations avec H⁺ et H₂O'],
  ['quantites', 'Quantités de matière et concentration'],
  ['charge', 'Capacité et électrons échangés'],
  ['pile', 'La pile cuivre-argent'],
  ['hydrogene', 'Un vélo à hydrogène'],
  ['prothese', 'La pile d\'une prothèse auditive'],
  ['col', 'Un col à vélo électrique']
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
  { id: 'vocabulaire', ref: '15.1', palier: 0, min: 15, nom: 'Définir et reconnaître un oxydant, un réducteur et un couple',
    cours: 'page 1, « Définitions : oxydant et réducteur »', ex: ['demi-equations:questions a et b'],
    q: 'Définis un oxydant et un réducteur. Dans le couple Cu<sup>2+</sup>/Cu, lequel est l\'oxydant ? Écris la demi-équation du couple.',
    r: `Oxydant : espèce qui peut capter des électrons. Réducteur : espèce qui peut céder des électrons.<br>L'oxydant s'écrit en premier : c'est Cu<sup>2+</sup>.${l('Cu<sup>2+</sup> + 2 e<sup>−</sup> = Cu')}`,
    pq: 'Ce sont des définitions du cours, demandées souvent au bac. Tout le chapitre s\'appuie dessus.',
    app: ['oxydoreduction-STI2D', 'module_1_cours', 'Cours : oxydants et réducteurs'], av: [] },
  { id: 'oxydation', ref: '15.2', palier: 0, min: 10, nom: 'Définir et reconnaître une oxydation et une réduction',
    cours: 'page 1, « Définitions : oxydant et réducteur »', ex: ['demi-equations:question c'],
    q: 'Zn → Zn<sup>2+</sup> + 2 e<sup>−</sup> : est-ce une oxydation ou une réduction ? Justifie.',
    r: 'Le zinc cède des électrons : c\'est une oxydation. Une réduction, c\'est l\'inverse : un gain d\'électrons.',
    pq: 'C\'est une définition du cours, demandée dans plus d\'un sujet sur trois.',
    app: ['oxydoreduction-STI2D', 'module_1_questions', 'Questions : oxydants et réducteurs'], av: ['vocabulaire'] },
  { id: 'definitions-pile', ref: '15.5', palier: 0, min: 10, nom: 'Définir pile, batterie et pile à combustible',
    cours: 'page 2, « Définitions »', ex: ['hydrogene:question 3'],
    q: 'Quelle conversion fait une pile ? Quelle est la différence avec une batterie ? Que consomme et que produit une pile à combustible à hydrogène ?',
    r: 'Une pile convertit de l\'énergie chimique en énergie électrique.<br>Une batterie est rechargeable : on inverse le sens de la réaction.<br>Une pile à combustible à hydrogène consomme du dihydrogène et du dioxygène, et produit de l\'eau.',
    pq: 'Ce sont des définitions du cours, sans calcul.',
    app: ['oxydoreduction-STI2D', 'module_4_cours', 'Cours : piles, accumulateurs, capacité et énergie'], av: [] },
  { id: 'capacite', ref: '15.7', palier: 0, min: 15, nom: 'Connaître l\'expression de la capacité en fonction de l\'intensité et de la durée',
    cours: 'page 2, « Capacité de la pile »', ex: ['charge:questions a et b'],
    q: 'Une pile débite 0,20 A pendant 1,0 h. Calcule la charge électrique, en coulombs puis en Ah.',
    r: `${l('Q = I × Δt', 'Q = 0,20 × 3600', 'Q = 720 C')}${l('Q = 0,20 × 1,0 = 0,20 Ah')}`,
    pq: 'C\'est une formule du cours, demandée souvent, ici et au chapitre 2.',
    app: ['oxydoreduction-STI2D', 'module_4_cours', 'Cours : piles, accumulateurs, capacité et énergie'], av: [] },
  { id: 'energie', ref: '15.8', palier: 0, min: 10, nom: 'Connaître l\'expression de l\'énergie d\'une pile en fonction de la capacité et de la tension',
    cours: 'page 2, « Énergie disponible dans une pile »', ex: ['prothese:question 7', 'col:question 4'],
    q: 'Une pile de 1,5 V a une capacité de 2,0 Ah. Calcule l\'énergie disponible, en Wh puis en joules.',
    r: `${l('E = Q × U', 'E = 2,0 × 1,5', 'E = 3,0 Wh')}${l('E = 3,0 × 3600', 'E = 1,1 × 10<sup>4</sup> J')}`,
    pq: 'C\'est une formule du cours, demandée souvent, ici et au chapitre 2.',
    app: ['oxydoreduction-STI2D', 'module_4_questions', 'Questions : piles et accumulateurs'], av: ['capacite'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'demi-equation', ref: '15.3', palier: 1, min: 20, nom: 'Écrire une demi-équation d\'oxydoréduction',
    cours: 'page 1, « Définitions : oxydant et réducteur »', ex: ['demi-equations:question a', 'hydrogene:question 1'],
    q: 'Écris les demi-équations des couples Al<sup>3+</sup>/Al, Fe<sup>3+</sup>/Fe<sup>2+</sup> et H<sup>+</sup>/H<sub>2</sub>. Que faut-il vérifier ?',
    r: `${l('Al<sup>3+</sup> + 3 e<sup>−</sup> = Al', 'Fe<sup>3+</sup> + e<sup>−</sup> = Fe<sup>2+</sup>', '2 H<sup>+</sup> + 2 e<sup>−</sup> = H<sub>2</sub>')}Il faut autant d'atomes et la même charge totale de chaque côté.`,
    pq: 'C\'est un geste de base : l\'équation de la réaction se construit avec les demi-équations.',
    app: ['oxydoreduction-STI2D', 'module_1_questions', 'Questions : oxydants et réducteurs'], av: ['vocabulaire'] },
  { id: 'reaction', ref: '15.4', palier: 1, min: 25, nom: 'Écrire l\'équation d\'une réaction à partir de deux demi-équations',
    cours: 'page 1, « Écrire une réaction d\'oxydoréduction »', ex: ['equation', 'h-eau'],
    q: 'Écris l\'équation de la réaction entre Ag<sup>+</sup> et Zn (couples Ag<sup>+</sup>/Ag et Zn<sup>2+</sup>/Zn).',
    r: `Zn cède 2 électrons, Ag<sup>+</sup> en capte 1 : on multiplie la première ligne par 2.${l('2 × (Ag<sup>+</sup> + e<sup>−</sup> → Ag)', 'Zn → Zn<sup>2+</sup> + 2 e<sup>−</sup>', '2 Ag<sup>+</sup> + Zn → 2 Ag + Zn<sup>2+</sup>')}Les électrons ne figurent plus dans l'équation finale.`,
    pq: 'C\'est le geste le plus demandé du chapitre : il tombe dans presque un sujet sur deux.',
    app: ['oxydoreduction-STI2D', 'module_2_cours', 'Cours : écrire une réaction d\'oxydoréduction'], av: ['demi-equation', 'oxydation'] },
  { id: 'schema', ref: '15.6', palier: 1, min: 25, nom: 'Schématiser une pile : anode, cathode, bornes, sens du courant et des électrons',
    cours: 'page 2, « Schéma de fonctionnement d\'une pile »', ex: ['pile'],
    q: 'Dans une pile cuivre-zinc, le zinc s\'oxyde. Quelle est la borne − ? Où est l\'anode ? Dans quel sens vont les électrons et le courant dans le circuit ? À quoi sert le pont salin ?',
    r: 'Le zinc libère des électrons : c\'est la borne −. L\'oxydation a lieu à l\'anode, donc l\'anode est l\'électrode de zinc.<br>Électrons : du zinc vers le cuivre. Courant : du cuivre (borne +) vers le zinc.<br>Le pont salin ferme le circuit : les ions y circulent.',
    pq: 'Ton cours le dit : c\'est un schéma à savoir faire. Il est demandé souvent au bac.',
    app: ['oxydoreduction-STI2D', 'module_5_cours', 'Cours : schéma de fonctionnement d\'une pile'], av: ['oxydation'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'electrons', ref: '15.9', palier: 2, min: 25, nom: 'Relier la charge à la quantité d\'électrons échangés et à la masse consommée',
    cours: 'pas dans le cours : méthode à prendre dans la correction de la feuille', ex: ['charge:questions c, d et e'],
    q: 'Une pile fournit 9650 C. Calcule la quantité de matière d\'électrons échangés (F = 96 500 C·mol<sup>−1</sup>), puis la masse de zinc consommé (Zn = Zn<sup>2+</sup> + 2 e<sup>−</sup> ; M = 65,4 g·mol<sup>−1</sup>).',
    r: `${l(`n(e<sup>−</sup>) = ${fr('Q', 'F')} = ${fr('9650', '96500')} = 0,100 mol`, `n(Zn) = ${fr('0,100', '2')} = 0,0500 mol`, 'm = 0,0500 × 65,4', 'm = 3,27 g')}Une mole de zinc libère 2 moles d'électrons : on divise par 2.`,
    pq: 'Les sujets le demandent, une fois la capacité et les demi-équations maîtrisées.',
    app: ['oxydoreduction-STI2D', 'module_3b_cours', 'Cours : électrons échangés et charge'], av: ['capacite', 'demi-equation'] },
  { id: 'sujet-hydrogene', palier: 2, min: 45, nom: 'Traiter un sujet type bac : le vélo à hydrogène',
    cours: 'pages 1 et 2', ex: ['hydrogene'],
    q: 'Refais les questions 1, 4 et 6 de l\'{hydrogene} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'équation de la pile, le nombre d\'électrons pour une mole de dihydrogène, la charge, puis l\'énergie en Wh.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['oxydoreduction-STI2D', 'module_4_questions', 'Questions : piles et accumulateurs'], av: ['definitions-pile', 'energie', 'reaction', 'electrons'] },
  { id: 'sujet-prothese', palier: 2, min: 45, nom: 'Traiter un sujet type bac : la pile d\'une prothèse auditive',
    cours: 'pages 1 et 2', ex: ['prothese'],
    q: 'Refais les questions 1, 2 et 5 de l\'{prothese} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'oxydation repérée grâce aux électrons, l\'équation après avoir égalisé les électrons, puis la masse de zinc.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['oxydoreduction-STI2D', 'module_3_questions', 'Questions : quantités de matière'], av: ['energie', 'reaction', 'schema', 'electrons'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'consommee', ref: '15.10', palier: 3, min: 25, nom: 'Calculer une masse ou une concentration consommée ou formée par une réaction d\'oxydoréduction',
    cours: 'pas dans ce cours : formules du chapitre 14, page 1', ex: ['quantites', 'pile:question e'],
    q: '2 Ag<sup>+</sup> + Cu → 2 Ag + Cu<sup>2+</sup> : on fait réagir 0,10 mol d\'ions Ag<sup>+</sup>. Calcule la masse d\'argent formé (M = 108 g·mol<sup>−1</sup>) et la quantité de matière de cuivre consommé.',
    r: `${l('n(Ag) = n(Ag<sup>+</sup>) = 0,10 mol', 'm(Ag) = 0,10 × 108 = 10,8 g', `n(Cu) = ${fr('0,10', '2')} = 0,050 mol`)}`,
    pq: 'C\'est rare dans les sujets, et c\'est la méthode du chapitre sur les combustions appliquée à une autre réaction.',
    app: ['oxydoreduction-STI2D', 'module_3a_cours', 'Cours : quantités consommées ou produites'], av: ['reaction'] },
  { id: 'sujet-col', palier: 3, min: 50, nom: 'Traiter un sujet long : un col à vélo électrique',
    cours: 'pages 1 et 2, plus les chapitres 1, 2, 10 et 14', ex: ['col'],
    q: 'Refais les questions 1, 3 et 5 de l\'{col} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la borne − reconnue avec les électrons, la masse de lithium, puis le pourcentage de batterie avec le rendement du moteur.',
    pq: 'Ce sujet reprend quatre autres chapitres : il suppose que tout le reste est solide.',
    app: null, av: ['energie', 'electrons'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['vocabulaire', 'oxydation', 'capacite', 'reaction', 'schema', 'electrons', 'consommee'];

PARCOURS.lancer({
  titre: 'Oxydoréduction', chapitre: 'Chimie, Tle STI2D, chapitre 15', numero: 15,
  cle: 'oxydoreduction-STI2D-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
