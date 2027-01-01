/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 3 : puissances active et apparente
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
  ['periode', 'Période, fréquence, pulsation'],
  ['efficace', 'Valeur maximale et valeur efficace'],
  ['oscillogramme', 'Lire un oscillogramme'],
  ['dephasage', 'Déphasage'],
  ['puissances', 'Puissance apparente et puissance active'],
  ['exprimer', 'Exprimer une grandeur'],
  ['bilan', 'Bilan de puissance d\'un moteur'],
  ['treuil', 'Treuil de chantier'],
  ['compresseur', 'Compresseur d\'une chambre froide'],
  ['pompe', 'Contrôle d\'un moteur de pompe'],
  ['solaire', 'Pompage solaire']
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
  { id: 'periode', ref: '3.1', palier: 0, min: 15, nom: 'Lire une période et connaître l\'expression de la fréquence en fonction de la période',
    cours: 'page 1, « Signal sinusoïdal »', ex: ['periode:questions a, b et c'],
    q: 'Une tension a une période de 5,0 ms. Calcule sa fréquence.',
    r: `${l(`f = ${fr('1', 'T')}`, `f = ${fr('1', '5,0 × 10<sup>−3</sup>')}`, 'f = 200 Hz')}La période se met en secondes.`,
    pq: 'C\'est une définition et une formule du cours, demandées dans plus de la moitié des sujets.',
    app: ['puissance-active', 'module_1', 'La valeur efficace d\'un signal'], av: [] },
  { id: 'efficace', ref: '3.2', palier: 0, min: 15, nom: 'Lire une valeur maximale et connaître l\'expression de la valeur efficace en fonction de la valeur maximale',
    cours: 'page 1, « Signal sinusoïdal »', ex: ['efficace'],
    q: 'Une tension sinusoïdale a une valeur maximale de 34 V. Que va afficher un voltmètre en position alternatif ?',
    r: `Il affiche la valeur efficace.${l(`U<sub>eff</sub> = ${fr('U<sub>max</sub>', '√2')}`, `U<sub>eff</sub> = ${fr('34', '√2')}`, 'U<sub>eff</sub> = 24 V')}`,
    pq: 'C\'est une formule du cours. Toutes les puissances se calculent avec les valeurs efficaces.',
    app: ['puissance-active', 'module_1', 'La valeur efficace d\'un signal'], av: [] },
  { id: 'pulsation', ref: '3.3', palier: 0, min: 15, nom: 'Connaître l\'expression de la pulsation en fonction de la fréquence et l\'expression d\'une tension sinusoïdale en fonction du temps',
    cours: 'page 1, « Pulsation »', ex: ['periode:questions a et d'],
    q: 'Une tension sinusoïdale a une fréquence de 50 Hz et une valeur maximale de 325 V. Calcule sa pulsation, puis écris l\'expression de u(t).',
    r: `${l('ω = 2π × f', 'ω = 2π × 50', 'ω = 314 rad·s<sup>−1</sup>')}${l('u(t) = U<sub>max</sub> × cos(ω × t)', 'u(t) = 325 × cos(314 × t)')}`,
    pq: 'Ce sont des formules du cours, à savoir écrire sans hésiter.',
    app: ['puissance-active', 'fiche_1', 'Fiche : la valeur efficace'], av: ['periode', 'efficace'] },
  { id: 'apparente', ref: '3.5', palier: 0, min: 10, nom: 'Connaître l\'expression de la puissance apparente en fonction de la tension et de l\'intensité efficaces',
    cours: 'page 2, « Puissances active et apparente »', ex: ['puissances:questions a et c'],
    q: 'Un appareil branché sur 230 V est traversé par 5,0 A. Calcule sa puissance apparente, avec son unité.',
    r: `${l('S = U<sub>eff</sub> × I<sub>eff</sub>', 'S = 230 × 5,0', 'S = 1,15 × 10<sup>3</sup> VA')}Elle s'exprime en voltampères (VA), pas en watts.`,
    pq: 'C\'est une formule du cours, avec une unité particulière.',
    app: ['puissance-active', 'module_4_cours', 'Cours : la puissance active en exercices'], av: ['efficace'] },
  { id: 'active', ref: '3.6', palier: 0, min: 15, nom: 'Connaître l\'expression de la puissance active en fonction de la tension, de l\'intensité et du déphasage',
    cours: 'page 2, « Puissances active et apparente »', ex: ['puissances'],
    q: 'Un moteur branché sur 230 V est traversé par 5,0 A, avec un facteur de puissance de 0,80. Calcule sa puissance active.',
    r: `${l('P = U<sub>eff</sub> × I<sub>eff</sub> × cos φ', 'P = 230 × 5,0 × 0,80', 'P = 920 W')}`,
    pq: 'C\'est la formule centrale du chapitre : la puissance active est celle que l\'appareil consomme vraiment.',
    app: ['puissance-active', 'module_2', 'Comprendre à quoi correspond la puissance active'], av: ['apparente'] },
  { id: 'facteur', ref: '3.7', palier: 0, min: 10, nom: 'Connaître l\'expression du facteur de puissance en fonction de la puissance active et de la puissance apparente',
    cours: 'page 2, « Puissances active et apparente »', ex: ['exprimer:question a'],
    q: 'Un moteur a une puissance active de 900 W et une puissance apparente de 1200 VA. Calcule son facteur de puissance. Que vaut-il pour un radiateur ?',
    r: `${l(`k = ${fr('P', 'S')}`, `k = ${fr('900', '1200')}`, 'k = 0,75')}Pour un radiateur, il n'y a pas de déphasage : k = 1.`,
    pq: 'C\'est une définition et une formule du cours. On la retrouve au chapitre suivant pour les pertes en ligne.',
    app: ['puissance-active', 'module_4_cours', 'Cours : la puissance active en exercices'], av: ['apparente', 'active'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'oscillogramme', palier: 1, min: 20, nom: 'Exploiter un oscillogramme : valeur maximale, période, puis valeur efficace, fréquence et expression de la tension',
    cours: 'page 1, exemple en bas de page', ex: ['oscillogramme'],
    q: 'Sur un oscillogramme, un motif dure 4 divisions et le sommet est à 3 divisions du milieu. Réglages : 5 ms par division et 10 V par division. Trouve la période, la fréquence, la valeur maximale et la valeur efficace.',
    r: `${l('T = 4 × 5 = 20 ms', `f = ${fr('1', '20 × 10<sup>−3</sup>')} = 50 Hz`, 'U<sub>max</sub> = 3 × 10 = 30 V', `U<sub>eff</sub> = ${fr('30', '√2')} = 21 V`)}`,
    pq: 'C\'est le geste de base du chapitre : tout part de ce qu\'on lit sur la courbe.',
    app: ['oscilloscope', 'module_2a_carreaux', 'Oscilloscope : mesurer une fréquence'], av: ['periode', 'efficace', 'pulsation'] },
  { id: 'exprimer', palier: 1, min: 25, nom: 'Isoler une intensité, une puissance apparente ou un facteur de puissance, et faire le bilan de puissance d\'un moteur',
    cours: 'page 2, « Puissances active et apparente »', ex: ['exprimer', 'bilan', 'treuil'],
    q: 'Un moteur a une puissance active de 1,38 kW sous 230 V, avec un facteur de puissance de 0,75. Calcule l\'intensité efficace. Son rendement est 0,80 : calcule sa puissance utile.',
    r: `${l('P = U<sub>eff</sub> × I<sub>eff</sub> × cos φ', `I<sub>eff</sub> = ${fr('P', 'U<sub>eff</sub> × cos φ')}`, `I<sub>eff</sub> = ${fr('1,38 × 10<sup>3</sup>', '230 × 0,75')}`, 'I<sub>eff</sub> = 8,0 A')}${l('P<sub>u</sub> = η × P', 'P<sub>u</sub> = 0,80 × 1380', 'P<sub>u</sub> = 1,1 × 10<sup>3</sup> W')}`,
    pq: 'C\'est un geste de base : les sujets donnent la plaque d\'un moteur et demandent l\'intensité ou la puissance utile.',
    app: ['puissance-active', 'module_4_exercices', 'Exercices d\'application'], av: ['active', 'facteur'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'dephasage', ref: '3.4', palier: 2, min: 20, nom: 'Mesurer un déphasage sur un graphique',
    cours: 'page 2, « Déphasage courant-tension »', ex: ['dephasage'],
    q: 'Une tension et un courant ont une période de 20 ms et sont décalés de 2,0 ms. Calcule le déphasage, puis le facteur de puissance. Dans quel mode doit être la calculatrice ?',
    r: `Une période correspond à 2π radians : c'est une proportionnalité.${l(`φ = ${fr('2π × Δt', 'T')}`, `φ = ${fr('2π × 2,0', '20')}`, 'φ = 0,63 rad')}${l('cos(0,63) = 0,81')}La calculatrice est en radians.`,
    pq: 'La lecture demande de la précision. Elle sert dans les sujets où le facteur de puissance n\'est pas donné.',
    app: ['puissance-active', 'module_3_cours', 'Cours : mesurer un déphasage'], av: ['periode', 'facteur'] },
  { id: 'sujet-compresseur', palier: 2, min: 40, nom: 'Traiter un sujet type bac : le compresseur d\'une chambre froide',
    cours: 'pages 1 et 2', ex: ['compresseur'],
    q: 'Refais les questions 1, 3 et 4 de l\'{compresseur} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : les lectures avec leurs unités, le déphasage en radians, puis les puissances calculées avec les valeurs efficaces.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['puissance-active', 'module_3_questions', 'Questions : le déphasage'], av: ['oscillogramme', 'exprimer', 'dephasage'] },
  { id: 'sujet-pompe', palier: 2, min: 40, nom: 'Traiter un sujet type bac : le contrôle d\'un moteur de pompe',
    cours: 'page 2, « Puissances active et apparente »', ex: ['pompe'],
    q: 'Refais les questions 3, 4 et 6 de l\'{pompe} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'intensité à partir de la puissance apparente, le résultat de la mesure écrit avec son incertitude-type, puis la baisse d\'intensité quand le facteur de puissance augmente.',
    pq: 'Un sujet complet ajoute les incertitudes aux puissances : on le garde pour quand les indispensables sont acquis.',
    app: ['puissance-active', 'module_4_exercices', 'Exercices d\'application'], av: ['exprimer'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-solaire', palier: 3, min: 45, nom: 'Traiter un sujet long : le pompage solaire',
    cours: 'pages 1 et 2, plus les chapitres 1 et 2', ex: ['solaire'],
    q: 'Refais les questions 1, 2 et 5 de l\'{solaire} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la puissance utile à partir de l\'énergie en une heure, les rendements dans le bon sens, puis la durée de fonctionnement avec l\'énergie de la batterie.',
    pq: 'Ce sujet reprend aussi les deux premiers chapitres : il suppose que tout le reste est solide.',
    app: null, av: ['exprimer'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['periode', 'efficace', 'active', 'oscillogramme', 'exprimer', 'dephasage', 'sujet-pompe', 'sujet-solaire'];

PARCOURS.lancer({
  titre: 'Puissances active et apparente', chapitre: 'Physique, Tle STI2D, chapitre 3', numero: 3,
  cle: 'puissance-active-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
