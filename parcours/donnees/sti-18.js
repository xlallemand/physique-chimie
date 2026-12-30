/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 18 : ondes sonores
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
  ['longueur-onde', 'Longueur d\'onde d\'un son'],
  ['echos', 'Distances et échos'],
  ['timbre', 'Hauteur et timbre'],
  ['niveau', 'Calculer un niveau sonore'],
  ['intensite', 'Retrouver une intensité sonore'],
  ['additionner', 'Additionner des sons'],
  ['distance', 'S\'éloigner d\'une source'],
  ['bouchons', 'Choisir ses bouchons d\'oreille'],
  ['concert', 'Concert en plein air'],
  ['guitare', 'Accorder une guitare'],
  ['pompe', 'La pompe à chaleur du voisin']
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
  { id: 'onde', ref: '18.1', palier: 0, min: 10, nom: 'Définir une onde et une onde mécanique, et savoir où le son se propage',
    cours: 'page 1, « Onde sonore »', ex: ['longueur-onde:question d'],
    q: 'Qu\'est-ce qu\'une onde ? Une onde mécanique ? Entend-on une explosion dans l\'espace ?',
    r: 'Une onde est un transfert d\'énergie sans transport de matière.<br>Une onde mécanique a besoin d\'un milieu matériel pour se propager.<br>Non : le son est une onde mécanique, il ne se propage pas dans le vide.',
    pq: 'C\'est une définition du cours, sans calcul.',
    app: ['ondes-sonores', 'module_1_cours', 'Cours : l\'onde sonore'], av: [] },
  { id: 'audible', ref: '18.2', palier: 0, min: 5, nom: 'Distinguer sons audibles et ultrasons',
    cours: 'chapitre 19, page 2 : fréquences de la voix ; à compléter avec la page du site', ex: [],
    q: 'Entre quelles fréquences l\'oreille humaine entend-elle ? Comment appelle-t-on un son de 40 kHz ?',
    r: 'De 20 Hz à 20 kHz environ.<br>À 40 kHz, c\'est un ultrason : on ne l\'entend pas.',
    pq: 'C\'est une connaissance de base, courte, qui rapporte des points sans calcul.',
    app: ['ondes-sonores', 'module_4a_cours', 'Cours : l\'audiogramme'], av: [] },
  { id: 'pur-complexe', ref: '18.3', palier: 0, min: 10, nom: 'Distinguer un son pur d\'un son complexe',
    cours: 'page 1, « Analyse spectrale d\'un son »', ex: ['timbre:question a'],
    q: 'Comment reconnais-tu un son pur sur son signal ? Sur son spectre ? Et un son complexe ?',
    r: 'Son pur : signal sinusoïdal, une seule raie sur le spectre.<br>Son complexe : signal périodique non sinusoïdal, plusieurs raies (fondamental et harmoniques).',
    pq: 'C\'est une définition du cours, demandée souvent au bac.',
    app: ['ondes-sonores', 'module_2_cours', 'Cours : son pur, son complexe'], av: [] },
  { id: 'hauteur-timbre', ref: '18.4', palier: 0, min: 15, nom: 'Définir et comparer la hauteur et le timbre',
    cours: 'page 1, « Vocabulaire »', ex: ['timbre'],
    q: 'Une flûte et un piano jouent la même note. Qu\'ont en commun les deux sons ? Qu\'est-ce qui change ? Comment le voit-on sur les spectres ?',
    r: 'Même hauteur : la fréquence du fondamental est la même.<br>Timbre différent : les harmoniques n\'ont pas les mêmes amplitudes.<br>Plus la fréquence est élevée, plus le son est aigu.',
    pq: 'C\'est une définition du cours, demandée souvent au bac.',
    app: ['ondes-sonores', 'module_2_simulation', 'Simulateur : notes et instruments'], av: ['pur-complexe'] },
  { id: 'longueur-onde', ref: '18.13', palier: 0, min: 15, nom: 'Connaître l\'expression de la longueur d\'onde d\'un son en fonction de la vitesse du son et de la fréquence',
    cours: 'page 1, « Vitesse du son dans l\'air », plus le chapitre 10, page 1', ex: ['longueur-onde:questions a, b et c'],
    q: 'Calcule la longueur d\'onde dans l\'air d\'un son de 170 Hz (vitesse du son : 340 m·s<sup>−1</sup>).',
    r: `${l(`λ = ${fr('v', 'f')}`, `λ = ${fr('340', '170')}`, 'λ = 2,0 m')}`,
    pq: 'C\'est la même formule que pour la lumière, avec la vitesse du son.',
    app: ['ondes-sonores', 'module_1_questions', 'Questions : l\'onde sonore'], av: ['onde'] },
  { id: 'doubler', ref: '18.8', palier: 0, min: 15, nom: 'Savoir ce qui s\'additionne quand il y a plusieurs sources sonores',
    cours: 'page 2, « Intensité sonore et niveau sonore »', ex: ['additionner:questions a et b'],
    q: 'Une machine produit 70 dB. Quel est le niveau sonore avec deux machines identiques ? Avec quatre ? Est-ce que les niveaux s\'additionnent ?',
    r: `Non : ce sont les intensités sonores qui s'additionnent, pas les niveaux.<br>Quand l'intensité double, le niveau augmente de 3 dB.${l('2 machines : 70 + 3 = 73 dB', '4 machines : 73 + 3 = 76 dB')}`,
    pq: 'C\'est une règle du cours, et le piège classique du chapitre.',
    app: ['ondes-sonores', 'module_3b_cours', 'Cours : additionner des sons'], av: [] },
  { id: 'paroi', ref: '18.10', palier: 0, min: 10, nom: 'Connaître les ondes incidente, réfléchie, transmise et absorbée',
    cours: 'page 2, « Atténuation du son »', ex: [],
    q: 'Un son arrive sur un mur. Que devient son énergie ? Nomme les différentes ondes.',
    r: 'L\'onde qui arrive est l\'onde incidente. Une partie repart : l\'onde réfléchie. Une partie est absorbée par le mur. Le reste traverse : l\'onde transmise.',
    pq: 'C\'est du vocabulaire du cours, utile dans les sujets sur l\'isolation d\'une salle.',
    app: ['ondes-sonores', 'module_4b_cours', 'Cours : atténuation par une paroi'], av: ['onde'] },
  { id: 'attenuation', ref: '18.11', palier: 0, min: 10, nom: 'Connaître l\'expression de l\'atténuation en fonction des niveaux sonores incident et transmis',
    cours: 'page 2, « Atténuation du son »', ex: ['bouchons:questions a et b'],
    q: 'Un bruit de 85 dB arrive sur une cloison. De l\'autre côté, on mesure 50 dB. Calcule l\'atténuation.',
    r: `${l('A = L<sub>incident</sub> − L<sub>transmis</sub>', 'A = 85 − 50', 'A = 35 dB')}`,
    pq: 'C\'est une définition et une formule du cours, très rapide à appliquer.',
    app: ['ondes-sonores', 'module_4b_cours', 'Cours : atténuation par une paroi'], av: ['paroi'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'note', ref: '18.5', palier: 1, min: 20, nom: 'Identifier une note à partir d\'un signal ou d\'un spectre',
    cours: 'page 1, « Savoir mesurer f sur le signal ou sur le spectre »', ex: ['timbre:questions b et d', 'guitare:questions 1, 2 et 3'],
    q: 'Un son est périodique : quatre périodes durent 9,1 ms. Est-ce un la<sub>3</sub> (440 Hz) ou un sol<sub>3</sub> (392 Hz) ?',
    r: `${l(`T = ${fr('9,1', '4')} = 2,275 ms`, `f = ${fr('1', '2,275 × 10<sup>−3</sup>')}`, 'f = 440 Hz')}C'est un la<sub>3</sub>.`,
    pq: 'C\'est un geste de base, demandé dans un sujet sur quatre : mesurer, calculer, comparer au tableau.',
    app: ['ondes-sonores', 'module_2_questions', 'Questions : son pur et son complexe'], av: ['hauteur-timbre'] },
  { id: 'intensite', ref: '18.7', palier: 1, min: 15, nom: 'Calculer une intensité sonore en fonction du niveau sonore (formule donnée)',
    cours: 'page 2, « Intensité sonore et niveau sonore »', ex: ['intensite'],
    q: 'Calcule l\'intensité sonore d\'un bruit de 80 dB. Données : I = I<sub>0</sub> × 10<sup>L / 10</sup> et I<sub>0</sub> = 1,0 × 10<sup>−12</sup> W·m<sup>−2</sup>.',
    r: `${l('I = 1,0 × 10<sup>−12</sup> × 10<sup>80 / 10</sup>', 'I = 1,0 × 10<sup>−12</sup> × 10<sup>8</sup>', 'I = 1,0 × 10<sup>−4</sup> W·m<sup>−2</sup>')}`,
    pq: 'La formule est donnée, mais la question tombe dans un sujet sur quatre : il faut savoir taper le calcul.',
    app: ['ondes-sonores', 'module_3a_cours', 'Cours : niveau sonore'], av: [] },

  /* ---------- Réussir au bac ---------- */
  { id: 'niveau', ref: '18.6', palier: 2, min: 20, nom: 'Calculer un niveau sonore en fonction de l\'intensité sonore (formule donnée)',
    cours: 'page 2, « Intensité sonore et niveau sonore »', ex: ['niveau', 'additionner:questions c et d'],
    q: `Calcule le niveau sonore pour une intensité de 5,0 × 10<sup>−5</sup> W·m<sup>−2</sup>. Données : L = 10 × log(${fr('I', 'I<sub>0</sub>')}) et I<sub>0</sub> = 1,0 × 10<sup>−12</sup> W·m<sup>−2</sup>.`,
    r: `${l(`L = 10 × log(${fr('5,0 × 10<sup>−5</sup>', '1,0 × 10<sup>−12</sup>')})`, 'L = 77 dB')}`,
    pq: 'Les sujets le demandent, souvent après une addition d\'intensités sonores.',
    app: ['ondes-sonores', 'module_3_questions', 'Questions : intensité et niveau sonores'], av: ['doubler', 'intensite'] },
  { id: 'echo', ref: '18.12', palier: 2, min: 15, nom: 'Relier distance, durée et vitesse du son, y compris en aller-retour',
    cours: 'page 1, « Vitesse du son dans l\'air »', ex: ['echos'],
    q: 'Un sonar reçoit l\'écho d\'un ultrason 0,40 s après l\'émission. La vitesse du son dans l\'eau est 1500 m·s<sup>−1</sup>. À quelle distance est le fond ?',
    r: `Pendant 0,40 s, l'ultrason fait l'aller et le retour.${l('2 × d = v × Δt', `d = ${fr('1500 × 0,40', '2')}`, 'd = 300 m')}`,
    pq: 'Les sujets le demandent, et l\'erreur classique est d\'oublier le retour.',
    app: ['ondes-sonores', 'module_1_questions', 'Questions : l\'onde sonore'], av: ['onde'] },
  { id: 'courbe', ref: '18.9', palier: 2, min: 20, nom: 'Exploiter une courbe de sensibilité ou d\'atténuation en fréquence',
    cours: 'page 2, « Courbe de sensibilité de l\'oreille humaine »', ex: ['bouchons'],
    q: 'Un casque atténue de 10 dB à 500 Hz et de 35 dB à 4000 Hz. Un bruit fait 90 dB à toutes les fréquences. Quel niveau arrive à l\'oreille à chaque fréquence ? Le timbre est-il conservé ?',
    r: `${l('500 Hz : 90 − 10 = 80 dB', '4000 Hz : 90 − 35 = 55 dB')}Les sons aigus sont beaucoup plus atténués que les graves : le timbre change.`,
    pq: 'C\'est une lecture de graphique suivie d\'une conclusion, une fois l\'atténuation connue.',
    app: ['ondes-sonores', 'module_4_questions', 'Questions : audiogramme et atténuation'], av: ['attenuation', 'hauteur-timbre'] },
  { id: 'distance', ref: '18.14', palier: 2, min: 20, nom: 'Relier intensité, puissance et distance (formule donnée)',
    cours: 'page 2, « L\'intensité sonore est la puissance d\'un son par unité de surface »', ex: ['distance'],
    q: `Une enceinte émet une puissance sonore de 1,0 W. Calcule l'intensité sonore à 10 m. Donnée : I = ${fr('P', '4π × R<sup>2</sup>')}. Que devient-elle à 20 m ?`,
    r: `${l(`I = ${fr('1,0', '4π × 10<sup>2</sup>')}`, 'I = 8,0 × 10<sup>−4</sup> W·m<sup>−2</sup>')}À une distance double, l'intensité est divisée par 4.`,
    pq: 'La formule est donnée : les sujets l\'associent au calcul d\'un niveau sonore.',
    app: ['ondes-sonores', 'module_5', 'Exercices du chapitre'], av: ['intensite'] },
  { id: 'sujet-concert', palier: 2, min: 45, nom: 'Traiter un sujet type bac : un concert en plein air',
    cours: 'pages 1 et 2', ex: ['concert'],
    q: 'Refais les questions 2, 3 et 5 de l\'{concert} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'intensité à partir du niveau, la puissance, l\'intensité puis le niveau plus loin, et l\'effet des bouchons sur la durée.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['ondes-sonores', 'module_3_questions', 'Questions : intensité et niveau sonores'], av: ['doubler', 'niveau', 'echo', 'distance', 'attenuation'] },
  { id: 'sujet-guitare', palier: 2, min: 45, nom: 'Traiter un sujet type bac : accorder une guitare',
    cours: 'page 1, « Analyse spectrale d\'un son » et « Vocabulaire »', ex: ['guitare'],
    q: 'Refais les questions 1, 3 et 7 de l\'{guitare} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la fréquence mesurée sur cinq périodes, la note jouée comparée à la note voulue, puis hauteur et timbre avec le piano.',
    pq: 'Un sujet complet réunit la première partie du chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['ondes-sonores', 'module_2_simulation', 'Simulateur : notes et instruments'], av: ['note'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-pompe', palier: 3, min: 50, nom: 'Traiter un sujet long : la pompe à chaleur du voisin',
    cours: 'pages 1 et 2, plus les chapitres 1, 3, 5, 8, 11 et 17', ex: ['pompe'],
    q: 'Refais les questions 1, 5 et 6 de l\'{pompe} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : le flux thermique, l\'intensité sonore à la fenêtre, puis le niveau total avec la somme des intensités.',
    pq: 'Ce sujet reprend six autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['niveau', 'distance'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['onde', 'pur-complexe', 'hauteur-timbre', 'note', 'intensite', 'niveau', 'courbe', 'sujet-pompe'];

PARCOURS.lancer({
  titre: 'Ondes sonores', chapitre: 'Physique, Tle STI2D, chapitre 18', numero: 18,
  cle: 'ondes-sonores-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
