/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 2 : piles et accumulateurs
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
  ['vocabulaire', 'Vocabulaire'],
  ['capacite', 'Capacité : calculs directs'],
  ['conversions', 'Capacité : conversions'],
  ['duree', 'Durée de fonctionnement et intensité'],
  ['energie', 'Énergie disponible'],
  ['massique', 'Énergie massique et énergie volumique'],
  ['associer', 'Associer des cellules'],
  ['camping', 'Batterie d\'un camping-car'],
  ['velo', 'Vélo à assistance électrique'],
  ['bateau', 'Quel accumulateur pour un bateau électrique ?'],
  ['lampadaire', 'Lampadaire solaire autonome']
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
  { id: 'vocabulaire', ref: '2.1', palier: 0, min: 10, nom: 'Distinguer une pile (non réversible) d\'un accumulateur (réversible)',
    cours: 'page 1, « Distinguer piles et accumulateurs »', ex: ['vocabulaire:questions a et c'],
    q: 'Quelle est la différence entre une pile et un accumulateur ? Quelle conversion d\'énergie se fait quand un accumulateur se décharge ? Et quand il se charge ?',
    r: 'Une pile n\'est pas réversible : on ne peut pas la recharger. Un accumulateur est réversible.<br>Décharge : énergie chimique → énergie électrique.<br>Charge : énergie électrique → énergie chimique.',
    pq: 'C\'est une définition du cours : elle rapporte des points sans calcul.',
    app: ['piles-accumulateurs', 'module_1_cours', 'Cours : pile ou accumulateur'], av: [] },
  { id: 'tension-vide', ref: '2.2', palier: 0, min: 10, nom: 'Définir la tension à vide et la capacité',
    cours: 'page 1, « Caractéristiques d\'une pile »', ex: ['vocabulaire:question b'],
    q: 'Que sont la tension à vide et la capacité d\'une pile ? Donne leurs unités.',
    r: 'Tension à vide : tension entre les bornes de la pile quand rien n\'est branché dessus, en volts (V).<br>Capacité : quantité d\'électricité que la pile peut fournir, en ampères-heures (Ah) ou en coulombs (C).',
    pq: 'Ce sont des définitions du cours : on les lit sur toutes les batteries.',
    app: ['piles-accumulateurs', 'module_2_cours', 'Cours : capacité et énergie disponible'], av: [] },
  { id: 'capacite', ref: '2.3', palier: 0, min: 20, nom: 'Connaître l\'expression de la capacité en fonction de l\'intensité et de la durée',
    cours: 'page 1, « Caractéristiques d\'une pile »', ex: ['capacite', 'conversions'],
    q: 'Une batterie débite 3,0 A pendant 2,0 h. Calcule la quantité d\'électricité fournie, en Ah puis en coulombs.',
    r: `${l('Q = I × Δt', 'Q = 3,0 × 2,0', 'Q = 6,0 Ah')}1 Ah, c'est 1 A pendant 3600 s, donc 3600 C.${l('Q = 6,0 × 3600', 'Q = 2,2 × 10<sup>4</sup> C')}`,
    pq: 'C\'est une formule du cours, demandée souvent, ici et dans le chapitre sur l\'oxydoréduction.',
    app: ['piles-accumulateurs', 'module_2_cours', 'Cours : capacité et énergie disponible'], av: ['tension-vide'] },
  { id: 'energie', ref: '2.4', palier: 0, min: 20, nom: 'Connaître l\'expression de l\'énergie disponible en fonction de la tension et de la capacité',
    cours: 'page 1, « Énergie disponible dans une pile »', ex: ['energie:questions a et b'],
    q: 'Une batterie porte l\'indication « 12 V – 50 Ah ». Calcule l\'énergie disponible en Wh, puis en joules.',
    r: `${l('E = U × Q', 'E = 12 × 50', 'E = 600 Wh')}${l('E = 600 × 3600', 'E = 2,16 × 10<sup>6</sup> J')}`,
    pq: 'C\'est une formule du cours. Avec elle, on trouve l\'autonomie d\'un appareil.',
    app: ['piles-accumulateurs', 'module_2_cours', 'Cours : capacité et énergie disponible'], av: ['capacite'] },
  { id: 'massique', ref: '2.5', palier: 0, min: 20, nom: 'Connaître les expressions de l\'énergie massique et de l\'énergie volumique',
    cours: 'page 1, « Énergie massique », puis « Énergie volumique »', ex: ['massique:questions a et d'],
    q: 'Une batterie de 5,0 kg et de 2,0 L stocke 600 Wh. Calcule son énergie massique, puis son énergie volumique en Wh·L<sup>−1</sup>.',
    r: `${l(`E<sub>m</sub> = ${fr('E', 'm')}`, `E<sub>m</sub> = ${fr('600', '5,0')}`, 'E<sub>m</sub> = 120 Wh·kg<sup>−1</sup>')}${l(`E<sub>v</sub> = ${fr('E', 'V')}`, `E<sub>v</sub> = ${fr('600', '2,0')}`, 'E<sub>v</sub> = 300 Wh·L<sup>−1</sup>')}`,
    pq: 'Ce sont des formules du cours. L\'unité aide à les retrouver.',
    app: ['piles-accumulateurs', 'module_3_cours', 'Cours : énergies massique et volumique'], av: ['energie'] },
  { id: 'associer', ref: '2.6', palier: 0, min: 20, nom: 'Connaître les règles d\'association des piles, en série et en dérivation',
    cours: 'page 1, « Branchements »', ex: ['associer'],
    q: 'On a deux batteries identiques, « 6,0 V – 10 Ah ». Donne la tension et la capacité de l\'ensemble en série, puis en dérivation.',
    r: 'En série, les tensions s\'additionnent : 12 V et 10 Ah.<br>En dérivation, les intensités s\'additionnent, donc les capacités aussi : 6,0 V et 20 Ah.<br>L\'énergie stockée est la même dans les deux cas.',
    pq: 'Ce sont deux règles courtes du cours, à connaître par cœur.',
    app: ['piles-accumulateurs', 'module_4_cours', 'Cours : branchements'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'isoler', palier: 1, min: 25, nom: 'Trouver une durée, une intensité, une capacité ou une masse en isolant la bonne grandeur',
    cours: 'page 1, « Caractéristiques d\'une pile »', ex: ['duree', 'energie:question c', 'massique:questions b et c'],
    q: 'Une batterie de 40 Ah alimente un appareil qui consomme 5,0 A. Calcule la durée de fonctionnement. Quelle masse de batterie à 150 Wh·kg<sup>−1</sup> faut-il pour stocker 3,0 kWh ?',
    r: `${l(`Q = I × Δt donc Δt = ${fr('Q', 'I')}`, `Δt = ${fr('40', '5,0')}`, 'Δt = 8,0 h')}${l(`E<sub>m</sub> = ${fr('E', 'm')} donc m = ${fr('E', 'E<sub>m</sub>')}`, `m = ${fr('3,0 × 10<sup>3</sup>', '150')}`, 'm = 20 kg')}`,
    pq: 'C\'est le geste de base du chapitre : autonomie, courant de charge et masse se trouvent toujours ainsi.',
    app: ['piles-accumulateurs', 'module_2_questions', 'Questions : capacité et énergie'], av: ['capacite', 'energie', 'massique'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'technologie', ref: '2.7', palier: 2, min: 20, nom: 'Choisir une technologie à partir d\'un tableau de caractéristiques',
    cours: 'page 1, « Énergie massique » et « Énergie volumique »', ex: ['camping', 'bateau:questions 2 et 6'],
    q: 'Pour un avion léger, on hésite entre deux batteries de même énergie : plomb, 40 Wh·kg<sup>−1</sup>, bon marché ; Li-ion, 160 Wh·kg<sup>−1</sup>, plus chère. Laquelle conseilles-tu ? Justifie avec un calcul.',
    r: `À énergie égale, on compare les masses.${l(`${fr('160', '40')} = 4,0`)}La batterie Li-ion est 4 fois plus légère. Dans un avion la masse est le critère important : on choisit le Li-ion, même plus cher.`,
    pq: 'Il faut d\'abord savoir calculer une énergie massique, puis argumenter avec les bons critères.',
    app: ['piles-accumulateurs', 'module_3_questions', 'Questions : énergies massique et volumique'], av: ['massique', 'isoler'] },
  { id: 'sujet-velo', palier: 2, min: 40, nom: 'Traiter un sujet type bac : le vélo à assistance électrique',
    cours: 'page 1 en entier', ex: ['velo'],
    q: 'Refais les questions 3, 5 et 7 de l\'{velo} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : le nombre de cellules en série vient de la tension, le nombre de branches vient de la capacité. L\'autonomie en kilomètres est une proportionnalité.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['piles-accumulateurs', 'module_4_questions', 'Questions : les branchements'], av: ['vocabulaire', 'isoler', 'associer'] },
  { id: 'sujet-bateau', palier: 2, min: 40, nom: 'Traiter un sujet type bac : l\'accumulateur d\'un bateau électrique',
    cours: 'page 1 en entier', ex: ['bateau'],
    q: 'Refais les questions 1, 2 et 3 de l\'{bateau} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la capacité à partir de l\'énergie et de la tension, la masse pour chaque technologie, puis le nombre de cellules arrondi à l\'entier supérieur si besoin.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['piles-accumulateurs', 'module_3_questions', 'Questions : énergies massique et volumique'], av: ['associer', 'technologie'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-lampadaire', palier: 3, min: 45, nom: 'Traiter un sujet long : le lampadaire solaire autonome',
    cours: 'page 1, plus le rendement et l\'aire sous une courbe (chapitre 1)', ex: ['lampadaire'],
    q: 'Refais les questions 1, 5 et 6 de l\'{lampadaire} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'aire sous la courbe donne la capacité utilisée, puis on divise par la part utilisable de la batterie, et les rendements se multiplient.',
    pq: 'Ce sujet reprend aussi le chapitre 1 et enchaîne plusieurs rendements : il suppose que tout le reste est solide.',
    app: null, av: ['isoler'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['vocabulaire', 'capacite', 'energie', 'isoler', 'associer', 'sujet-velo', 'technologie', 'sujet-lampadaire'];

PARCOURS.lancer({
  titre: 'Piles et accumulateurs', chapitre: 'Physique, Tle STI2D, chapitre 2', numero: 2,
  cle: 'piles-accumulateurs-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
