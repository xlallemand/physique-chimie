/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 4 : transport et distribution de l'électricité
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
  ['joule', 'Pertes par effet Joule'],
  ['ligne', 'Pertes dans une ligne'],
  ['rapport', 'Rapport de transformation'],
  ['spires', 'Spires, tension d\'entrée, intensités'],
  ['haute-tension', 'Pourquoi la haute tension ?'],
  ['facteur', 'Facteur de puissance et pertes'],
  ['protections', 'Protéger les personnes et les biens'],
  ['centrale', 'De la centrale à l\'usine'],
  ['usine', 'Améliorer l\'installation d\'une usine'],
  ['microcentrale', 'Une microcentrale hydroélectrique']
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
  { id: 'joule', ref: '4.1', palier: 0, min: 15, nom: 'Connaître l\'expression des pertes par effet Joule en fonction de la résistance et de l\'intensité',
    cours: 'page 1, « Pertes par effet Joule dans les lignes électriques »', ex: ['joule:questions a et b', 'ligne'],
    q: 'Un câble de résistance 0,50 Ω est traversé par 20 A. Calcule la puissance perdue par effet Joule. Que devient-elle si l\'intensité double ?',
    r: `${l('P<sub>J</sub> = R × I<sup>2</sup>', 'P<sub>J</sub> = 0,50 × 20<sup>2</sup>', 'P<sub>J</sub> = 200 W')}Si l'intensité double, la puissance perdue est multipliée par 4, à cause du carré.`,
    pq: 'C\'est la formule centrale du chapitre : toutes les explications sur le transport s\'appuient dessus.',
    app: ['transport-electricite', 'module_1_cours', 'Cours : pertes par effet Joule'], av: [] },
  { id: 'transformateur', ref: '4.4', palier: 0, min: 20, nom: 'Connaître l\'expression du rapport de transformation en fonction des nombres de spires, des tensions ou des intensités',
    cours: 'page 1, « Transformateurs »', ex: ['rapport:questions a, b et c'],
    q: 'Un transformateur transforme 230 V en 23 V. Calcule son rapport de transformation. Il reçoit 1,0 A : quelle intensité fournit-il ?',
    r: `${l(`m = ${fr('U<sub>2</sub>', 'U<sub>1</sub>')}`, `m = ${fr('23', '230')}`, 'm = 0,10')}${l(`m = ${fr('I<sub>1</sub>', 'I<sub>2</sub>')} donc I<sub>2</sub> = ${fr('I<sub>1</sub>', 'm')}`, `I<sub>2</sub> = ${fr('1,0', '0,10')}`, 'I<sub>2</sub> = 10 A')}La tension diminue, l'intensité augmente. On a aussi m = ${fr('N<sub>2</sub>', 'N<sub>1</sub>')}.`,
    pq: 'Ce sont des formules du cours. L\'intensité varie à l\'inverse de la tension : c\'est le piège à connaître.',
    app: ['transport-electricite', 'module_2_cours', 'Cours : propriétés du transformateur'], av: [] },
  { id: 'elevateur', ref: '4.5', palier: 0, min: 10, nom: 'Reconnaître un transformateur élévateur ou abaisseur',
    cours: 'page 1, « Transformateurs »', ex: ['rapport:question d'],
    q: 'Un transformateur a un rapport de transformation de 40, un autre de 0,020. Lequel est placé à la sortie d\'une centrale ? Lequel est placé près des maisons ?',
    r: '40 est plus grand que 1 : il est élévateur de tension, placé à la sortie de la centrale.<br>0,020 est plus petit que 1 : il est abaisseur de tension, placé près des maisons.',
    pq: 'C\'est une connaissance du cours, immédiate une fois le rapport de transformation compris.',
    app: ['transport-electricite', 'module_2_simulation', 'Simulateur : manipuler un transformateur'], av: ['transformateur'] },
  { id: 'protections', ref: '4.6', palier: 0, min: 15, nom: 'Connaître les protections des personnes et des biens',
    cours: 'page 1, « Risques électriques »', ex: ['protections'],
    q: 'Quel est le rôle d\'un disjoncteur ? Et celui d\'un disjoncteur différentiel ? À quoi sert la prise de terre ?',
    r: 'Disjoncteur : il coupe si l\'intensité est trop grande. Il protège les biens (incendie).<br>Disjoncteur différentiel : il coupe s\'il détecte une fuite de courant. Il protège les personnes.<br>Terre : le courant de fuite passe par le fil de terre et non par la personne.',
    pq: 'C\'est une connaissance du cours, sans calcul : ce sont des points faciles, et c\'est utile chez toi.',
    app: ['transport-electricite', 'module_3_cours', 'Cours : risque électrique'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'intensite', palier: 1, min: 20, nom: 'Calculer l\'intensité dans une ligne, puis les pertes, à partir de la puissance transportée et de la tension',
    cours: 'page 1, « Pertes par effet Joule », plus chapitre 3, page 2', ex: ['joule:questions c et d', 'spires'],
    q: 'Une ligne de résistance 2,0 Ω transporte une puissance apparente de 1,0 MVA sous 20 kV. Calcule l\'intensité, puis les pertes par effet Joule.',
    r: `${l(`S = U × I donc I = ${fr('S', 'U')}`, `I = ${fr('1,0 × 10<sup>6</sup>', '20 × 10<sup>3</sup>')}`, 'I = 50 A')}${l('P<sub>J</sub> = R × I<sup>2</sup>', 'P<sub>J</sub> = 2,0 × 50<sup>2</sup>', 'P<sub>J</sub> = 5,0 × 10<sup>3</sup> W')}`,
    pq: 'C\'est l\'enchaînement de base du chapitre : tous les sujets sur le transport passent par ces deux calculs.',
    app: ['transport-electricite', 'module_1_questions', 'Questions : pertes par effet Joule'], av: ['joule', 'transformateur'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'haute-tension', ref: '4.2', palier: 2, min: 20, nom: 'Expliquer pourquoi on élève la tension pour transporter l\'électricité',
    cours: 'page 1, « Pertes par effet Joule dans les lignes électriques »', ex: ['haute-tension'],
    q: 'Pour la même puissance transportée, on multiplie la tension par 10. Par combien l\'intensité est-elle divisée ? Et les pertes ? Conclus.',
    r: 'La puissance apparente ne change pas : si U est multipliée par 10, I est divisée par 10.<br>Les pertes dépendent de I<sup>2</sup> : elles sont divisées par 100.<br>On élève donc la tension pour diminuer les pertes par effet Joule.',
    pq: 'C\'est un raisonnement à rédiger en plusieurs étapes, une fois les formules connues.',
    app: ['transport-electricite', 'module_1_cours', 'Cours : pertes par effet Joule'], av: ['intensite'] },
  { id: 'facteur-puissance', ref: '4.3', palier: 2, min: 20, nom: 'Relier le facteur de puissance aux pertes en ligne et à la valeur minimale imposée',
    cours: 'page 1, « Facteur de puissance »', ex: ['facteur'],
    q: 'Le facteur de puissance d\'une usine baisse, mais sa puissance active reste la même. Comment varient l\'intensité et les pertes dans la ligne ? Quelle valeur minimale est imposée aux entreprises ?',
    r: 'Pour la même puissance active, si cos φ diminue, l\'intensité augmente. Les pertes par effet Joule augmentent donc aussi.<br>Le facteur de puissance doit être au moins égal à 0,93.',
    pq: 'Les sujets le demandent, mais il faut d\'abord être à l\'aise avec les pertes et la puissance active.',
    app: ['transport-electricite', 'module_4_cours', 'Cours : méthode et exemples'], av: ['intensite'] },
  { id: 'sujet-centrale', palier: 2, min: 40, nom: 'Traiter un sujet type bac : de la centrale à l\'usine',
    cours: 'page 1 en entier', ex: ['centrale'],
    q: 'Refais les questions 2, 3 et 4 de l\'{centrale} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'intensité à la sortie de la centrale, celle dans la ligne après le transformateur, puis les pertes en pourcentage de la puissance transportée.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['transport-electricite', 'module_4_exercices', 'Exercices'], av: ['elevateur', 'intensite', 'haute-tension'] },
  { id: 'sujet-usine', palier: 2, min: 40, nom: 'Traiter un sujet type bac : améliorer l\'installation d\'une usine',
    cours: 'page 1, « Facteur de puissance »', ex: ['usine'],
    q: 'Refais les questions 2, 3 et 4 de l\'{usine} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'intensité avec le facteur de puissance, les pertes, l\'énergie perdue en kWh sur une année, puis les mêmes calculs avec les condensateurs.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['transport-electricite', 'module_4_exercices', 'Exercices'], av: ['facteur-puissance'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-microcentrale', palier: 3, min: 45, nom: 'Traiter un sujet long : une microcentrale hydroélectrique',
    cours: 'page 1, plus les chapitres 1 et 3', ex: ['microcentrale'],
    q: 'Refais les questions 2, 4 et 5 de l\'{microcentrale} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la puissance de l\'eau à partir de l\'énergie d\'une seconde, les pertes sans transformateur, puis les pertes avec le transformateur, bien plus faibles.',
    pq: 'Ce sujet reprend aussi la puissance, le rendement et le facteur de puissance : il suppose que tout le reste est solide.',
    app: null, av: ['elevateur', 'intensite'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['joule', 'transformateur', 'protections', 'intensite', 'facteur-puissance', 'haute-tension', 'sujet-microcentrale'];

PARCOURS.lancer({
  titre: 'Transport et distribution de l\'électricité', chapitre: 'Physique, Tle STI2D, chapitre 4', numero: 4,
  cle: 'transport-electricite-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
