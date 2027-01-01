/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 7 : théorème de l'énergie cinétique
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
  ['travail', 'Travail d\'une force'],
  ['conversions', 'Travail : conversions, force et distance'],
  ['poids', 'Travail du poids'],
  ['cinetique', 'Énergie cinétique'],
  ['trainee', 'Force de traînée'],
  ['bilan', 'Bilan des travaux'],
  ['chute', 'Chute et lancer vertical'],
  ['camion', 'Freinage d\'un camion'],
  ['tyrolienne', 'Tyrolienne'],
  ['securite', 'Sécurité routière'],
  ['autonomie', 'Autonomie d\'une voiture électrique']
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
  { id: 'frottements', ref: '7.1', palier: 0, min: 10, nom: 'Distinguer frottements solides et fluides (traînée)',
    cours: 'page 1, « Forces de frottements »', ex: ['trainee:question a'],
    q: 'Une voiture roule. Où y a-t-il des frottements solides ? Des frottements fluides ? Dans quel sens agissent-ils ?',
    r: 'Solides : entre les pneus et la route.<br>Fluides : entre la carrosserie et l\'air. Cette force s\'appelle la traînée.<br>Ils s\'opposent au mouvement.',
    pq: 'C\'est du vocabulaire du cours, nécessaire pour ne pas oublier une force dans un bilan.',
    app: ['energie-cinetique', 'module_1_cours', 'Cours : forces de frottement'], av: [] },
  { id: 'travail', ref: '7.2', palier: 0, min: 20, nom: 'Connaître l\'expression du travail d\'une force en fonction de la force, du déplacement et de l\'angle',
    cours: 'page 1, « Énergie transmise à un solide par une force »', ex: ['travail', 'conversions:question a'],
    q: 'Une force de 200 N tire un chariot sur 10 m, avec un angle de 60° par rapport au déplacement. Calcule son travail.',
    r: `${l('W = F × AB × cos α', 'W = 200 × 10 × cos(60°)', 'W = 1,0 × 10<sup>3</sup> J')}La calculatrice est en degrés.`,
    pq: 'C\'est une formule du cours, à la base de tout le chapitre.',
    app: ['energie-cinetique', 'module_2a_cours', 'Cours : le travail d\'une force'], av: [] },
  { id: 'moteur', ref: '7.3', palier: 0, min: 10, nom: 'Reconnaître un travail moteur, résistant ou nul',
    cours: 'page 1, « Énergie transmise à un solide par une force »', ex: ['travail', 'bilan:question a'],
    q: 'Une voiture freine sur une route horizontale. Le travail du poids, celui de la réaction normale et celui des freins sont-ils moteurs, résistants ou nuls ?',
    r: 'Poids et réaction normale : perpendiculaires au déplacement, travail nul.<br>Freins : force opposée au mouvement, travail négatif, donc résistant.',
    pq: 'C\'est une connaissance du cours. Elle évite les erreurs de signe dans les bilans.',
    app: ['energie-cinetique', 'module_2b_cours', 'Cours : travail moteur, résistant ou nul'], av: ['travail'] },
  { id: 'travail-poids', ref: '7.4', palier: 0, min: 15, nom: 'Connaître l\'expression du travail du poids en fonction de la masse, de l\'intensité de la pesanteur et de la différence d\'altitude',
    cours: 'page 1, « Cas particulier : travail du poids »', ex: ['poids:questions a et b'],
    q: 'Un objet de 5,0 kg descend de 2,0 m (g = 9,81 N·kg<sup>−1</sup>). Calcule le travail de son poids. Et s\'il monte de 2,0 m ?',
    r: `${l('W = m × g × h', 'W = 5,0 × 9,81 × 2,0', 'W = 98 J')}S'il monte, le travail est résistant : −98 J.`,
    pq: 'C\'est une formule du cours. Le signe se retrouve avec le bon sens : le poids aide à descendre et freine la montée.',
    app: ['energie-cinetique', 'module_2c_cours', 'Cours : travail du poids'], av: ['travail', 'moteur'] },
  { id: 'energie-cinetique', ref: '7.5', palier: 0, min: 15, nom: 'Connaître l\'expression de l\'énergie cinétique en fonction de la masse et de la vitesse',
    cours: 'page 1, « Énergie cinétique »', ex: ['cinetique:questions a, b, c et e'],
    q: 'Calcule l\'énergie cinétique d\'une moto de 200 kg qui roule à 36 km·h<sup>−1</sup>. Que devient-elle si la vitesse double ?',
    r: `${l(`v = ${fr('36', '3,6')} = 10 m·s<sup>−1</sup>`, `E<sub>c</sub> = ${fr('1', '2')} × m × v<sup>2</sup>`, 'E<sub>c</sub> = 0,5 × 200 × 10<sup>2</sup>', 'E<sub>c</sub> = 1,0 × 10<sup>4</sup> J')}Si la vitesse double, l'énergie est multipliée par 4.`,
    pq: 'C\'est une formule du cours, demandée souvent au bac.',
    app: ['energie-cinetique', 'module_3a_cours', 'Cours : l\'énergie cinétique'], av: [] },
  { id: 'theoreme', ref: '7.6', palier: 0, min: 20, nom: 'Énoncer et écrire le théorème de l\'énergie cinétique',
    cours: 'page 2, « Théorème de l\'énergie cinétique »', ex: ['bilan'],
    q: 'Énonce le théorème de l\'énergie cinétique. Écris-le pour une voiture qui freine sur une route horizontale jusqu\'à l\'arrêt.',
    r: `La variation d'énergie cinétique entre deux points est égale à la somme des travaux des forces.${l('ΔE<sub>c</sub> = ΣW', `0 − ${fr('1', '2')} × m × v<sup>2</sup> = −F × d`)}`,
    pq: 'C\'est la loi centrale du chapitre : tous les sujets y arrivent.',
    app: ['energie-cinetique', 'module_4a_cours', 'Cours : énoncé du théorème'], av: ['energie-cinetique', 'moteur'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'isoler', palier: 1, min: 25, nom: 'Convertir une vitesse et isoler une force, une distance, une hauteur ou une vitesse',
    cours: 'page 1, formules du travail et de l\'énergie cinétique', ex: ['conversions:questions b et c', 'poids:question c', 'cinetique:question d'],
    q: 'Une voiture de 1000 kg a une énergie cinétique de 50 kJ. Calcule sa vitesse, en m·s<sup>−1</sup> puis en km·h<sup>−1</sup>.',
    r: `${l(`E<sub>c</sub> = ${fr('1', '2')} × m × v<sup>2</sup> donc v = √(${fr('2 × E<sub>c</sub>', 'm')})`, `v = √(${fr('2 × 50 × 10<sup>3</sup>', '1000')})`, 'v = 10 m·s<sup>−1</sup>', 'v = 10 × 3,6 = 36 km·h<sup>−1</sup>')}`,
    pq: 'C\'est un geste de base : les sujets demandent la vitesse ou la distance, rarement l\'énergie seule.',
    app: ['energie-cinetique', 'module_3c_cours', 'Cours : retrouver la vitesse'], av: ['travail', 'travail-poids', 'energie-cinetique'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'trouver', ref: '7.7', palier: 2, min: 30, nom: 'Trouver une vitesse, une distance ou une force avec le théorème de l\'énergie cinétique',
    cours: 'page 2, « Utilisation », puis page 3, exemples 3 à 5', ex: ['chute', 'camion'],
    q: 'Une voiture de 1000 kg roule à 20 m·s<sup>−1</sup>. Elle s\'arrête en 40 m sur une route horizontale. Calcule la force de freinage.',
    r: `Seule la force de freinage travaille.${l(`0 − ${fr('1', '2')} × m × v<sup>2</sup> = −F × d`, `F = ${fr('m × v<sup>2</sup>', '2 × d')}`, `F = ${fr('1000 × 20<sup>2</sup>', '2 × 40')}`, 'F = 5,0 × 10<sup>3</sup> N')}`,
    pq: 'Ton cours le dit : ce sont des classiques du bac. Il faut d\'abord connaître le théorème.',
    app: ['energie-cinetique', 'module_4d_cours', 'Cours : utilisation, freinage'], av: ['theoreme', 'isoler'] },
  { id: 'sujet-tyrolienne', palier: 2, min: 40, nom: 'Traiter un sujet type bac : la tyrolienne',
    cours: 'pages 1 à 3', ex: ['tyrolienne'],
    q: 'Refais les questions 2, 4 et 5 de l\'{tyrolienne} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la vitesse sans frottements, le travail du poids avec la bonne hauteur, puis le travail des frottements par différence, avec son signe.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['energie-cinetique', 'module_4_questions', 'Questions : théorème de l\'énergie cinétique'], av: ['frottements', 'trouver'] },
  { id: 'sujet-securite', palier: 2, min: 40, nom: 'Traiter un sujet type bac : la sécurité routière',
    cours: 'pages 1 à 3', ex: ['securite'],
    q: 'Refais les questions 1, 2 et 3 de l\'{securite} sans regarder ta première rédaction, pour 80 km·h<sup>−1</sup>.',
    r: 'Compare avec la correction de la question 4 : la distance de réaction à vitesse constante, la distance de freinage avec le théorème, puis leur somme comparée à la distance de l\'obstacle.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['energie-cinetique', 'module_4e_cours', 'Cours : distance de freinage'], av: ['trouver'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'trainee', ref: '7.8', palier: 3, min: 15, nom: 'Calculer une traînée avec la formule donnée',
    cours: 'page 1, « Frottements fluides » (formule toujours donnée)', ex: ['trainee'],
    q: `Calcule la traînée d'une voiture à 20 m·s<sup>−1</sup>, avec ρ = 1,2 kg·m<sup>−3</sup>, S = 2,0 m<sup>2</sup> et C<sub>x</sub> = 0,30. Donnée : f = ${fr('1', '2')} × ρ × v<sup>2</sup> × S × C<sub>x</sub>.`,
    r: `${l('f = 0,5 × 1,2 × 20<sup>2</sup> × 2,0 × 0,30', 'f = 144 N')}Pense à mettre la vitesse au carré et en m·s<sup>−1</sup>.`,
    pq: 'La formule n\'est pas à connaître : l\'énoncé la donne. C\'est rare dans les sujets.',
    app: ['energie-cinetique', 'module_1_questions', 'Questions : forces de frottement'], av: ['frottements'] },
  { id: 'sujet-autonomie', palier: 3, min: 50, nom: 'Traiter un sujet long : l\'autonomie d\'une voiture électrique',
    cours: 'pages 1 et 2, plus les chapitres 1, 2 et 6', ex: ['autonomie'],
    q: 'Refais les questions 4, 5 et 7 de l\'{autonomie} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : à vitesse constante, la force motrice compense les frottements ; son travail sur 100 km donne l\'énergie, puis on tient compte du rendement et de la batterie.',
    pq: 'Ce sujet reprend aussi l\'accélération, le rendement et les batteries : il suppose que tout le reste est solide.',
    app: null, av: ['trainee', 'trouver'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['travail', 'energie-cinetique', 'theoreme', 'isoler', 'trouver', 'sujet-tyrolienne', 'sujet-autonomie'];

PARCOURS.lancer({
  titre: 'Théorème de l\'énergie cinétique', chapitre: 'Physique, Tle STI2D, chapitre 7', numero: 7,
  cle: 'energie-cinetique-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
