/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 19 : ondes électromagnétiques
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
  ['longueur-onde', 'Longueur d\'onde et fréquence'],
  ['bandes', 'Les bandes de fréquences'],
  ['duree', 'Durée de propagation'],
  ['modulation', 'Modulation d\'amplitude ou de fréquence'],
  ['bande', 'Bande occupée par un signal'],
  ['antenne', 'Longueur d\'une antenne'],
  ['intensite', 'Intensité d\'une onde'],
  ['cinq-g', 'Trois fréquences pour la 5G'],
  ['drone', 'Piloter un drone'],
  ['emetteur', 'L\'émetteur grandes ondes'],
  ['voyager', 'Voyager 1, la sonde la plus lointaine']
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
  { id: 'vide', ref: '19.1', palier: 0, min: 10, nom: 'Savoir où et à quelle vitesse se propage une onde électromagnétique',
    cours: 'page 1, « Onde électromagnétique »', ex: ['longueur-onde:question d', 'duree'],
    q: 'Une onde électromagnétique a-t-elle besoin d\'un milieu matériel ? Quelle est sa vitesse dans le vide ? Combien de temps met-elle pour parcourir 6,0 × 10<sup>8</sup> m ?',
    r: `Non, elle se propage aussi dans le vide, contrairement au son.<br>Sa vitesse est c = 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>.${l(`Δt = ${fr('d', 'c')}`, `Δt = ${fr('6,0 × 10<sup>8</sup>', '3,00 × 10<sup>8</sup>')}`, 'Δt = 2,0 s')}`,
    pq: 'C\'est une connaissance du cours, et la différence principale avec les ondes sonores.',
    app: ['ondes-electromagnetiques', 'module_1a_cours', 'Cours : longueur d\'onde et fréquence'], av: [] },
  { id: 'longueur-onde', ref: '19.2', palier: 0, min: 15, nom: 'Connaître la relation entre longueur d\'onde, fréquence et célérité de la lumière',
    cours: 'page 1, « Relation entre longueur d\'onde et fréquence »', ex: ['longueur-onde:questions a et b'],
    q: 'Calcule la longueur d\'onde d\'une onde de 1,5 GHz (c = 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>). Quand la fréquence augmente, que fait la longueur d\'onde ?',
    r: `${l(`c = λ × f donc λ = ${fr('c', 'f')}`, `λ = ${fr('3,00 × 10<sup>8</sup>', '1,5 × 10<sup>9</sup>')}`, 'λ = 0,20 m')}Quand la fréquence augmente, la longueur d'onde diminue.`,
    pq: 'C\'est une formule du cours, demandée souvent, ici et au chapitre 10.',
    app: ['ondes-electromagnetiques', 'module_1_questions', 'Questions : longueur d\'onde et fréquence'], av: ['vide'] },
  { id: 'transposition', ref: '19.4', palier: 0, min: 15, nom: 'Expliquer la transposition de fréquence (modulation) et son intérêt',
    cours: 'page 2, « Transposition fréquentielle (modulation) »', ex: ['modulation'],
    q: 'En quoi consiste la transposition de fréquence ? Donne deux raisons de l\'utiliser pour transmettre la voix. Quels sont les deux types de modulation ?',
    r: 'Elle décale les fréquences du signal vers des fréquences beaucoup plus hautes.<br>Raison 1 : les basses fréquences se transmettent mal, leur portée est limitée.<br>Raison 2 : chaque émetteur a sa propre bande, les signaux ne se brouillent pas.<br>Modulation d\'amplitude ou de fréquence.',
    pq: 'C\'est une explication du cours, à savoir rédiger en quelques phrases.',
    app: ['ondes-electromagnetiques', 'module_3a_cours', 'Cours : transposition et modulation'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'isoler', palier: 1, min: 15, nom: 'Passer d\'une longueur d\'onde à une fréquence avec les bonnes unités',
    cours: 'page 1, « Relation entre longueur d\'onde et fréquence »', ex: ['longueur-onde:question c', 'cinq-g:question a'],
    q: 'Calcule la fréquence d\'une onde de longueur d\'onde 6,0 cm, en gigahertz (c = 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>).',
    r: `${l(`f = ${fr('c', 'λ')}`, `f = ${fr('3,00 × 10<sup>8</sup>', '6,0 × 10<sup>−2</sup>')}`, 'f = 5,0 × 10<sup>9</sup> Hz, soit 5,0 GHz')}`,
    pq: 'C\'est un geste de base : les erreurs viennent des kilohertz, mégahertz, gigahertz et des centimètres.',
    app: ['ondes-electromagnetiques', 'module_1_questions', 'Questions : longueur d\'onde et fréquence'], av: ['longueur-onde'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'domaine', ref: '19.3', palier: 2, min: 15, nom: 'Situer une onde dans un domaine de fréquences ou de longueurs d\'onde',
    cours: 'page 1, « Domaines de fréquences dans les télécommunications »', ex: ['bandes', 'cinq-g:questions b et c'],
    q: 'La bande VHF va de 30 MHz à 300 MHz et la bande UHF de 300 MHz à 3 GHz. Dans quelle bande est une onde de longueur d\'onde 1,5 m ?',
    r: `On calcule d'abord la fréquence.${l(`f = ${fr('3,00 × 10<sup>8</sup>', '1,5')}`, 'f = 2,0 × 10<sup>8</sup> Hz, soit 200 MHz')}Elle est dans la bande VHF.`,
    pq: 'Les sujets le demandent avec un tableau ou une échelle : il faut d\'abord savoir calculer la fréquence.',
    app: ['ondes-electromagnetiques', 'module_2a_cours', 'Cours : bandes de fréquences'], av: ['isoler'] },
  { id: 'antenne', ref: '19.5', palier: 2, min: 20, nom: 'Dimensionner une antenne (demi-onde, quart d\'onde)',
    cours: 'page 2, « Dimensionnement des antennes »', ex: ['antenne'],
    q: 'Calcule la longueur d\'une antenne quart d\'onde pour une fréquence de 100 MHz (c = 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>).',
    r: `${l(`λ = ${fr('3,00 × 10<sup>8</sup>', '100 × 10<sup>6</sup>')} = 3,0 m`, `ℓ = ${fr('λ', '4')}`, `ℓ = ${fr('3,0', '4')}`, 'ℓ = 0,75 m')}`,
    pq: 'Les sujets le demandent, en deux étapes : la longueur d\'onde, puis la longueur de l\'antenne.',
    app: ['ondes-electromagnetiques', 'module_4_cours', 'Cours : dimensionner une antenne'], av: ['isoler'] },
  { id: 'intensite', ref: '19.7', palier: 2, min: 20, nom: 'Relier intensité, puissance et distance (formule donnée)',
    cours: 'pas dans le cours : la formule est donnée dans l\'énoncé', ex: ['intensite'],
    q: `Un émetteur a une puissance de 50 W. Calcule l'intensité de l'onde à 200 m. Donnée : I = ${fr('P', '4π × R<sup>2</sup>')}. À quelle distance est-elle 4 fois plus faible ?`,
    r: `${l(`I = ${fr('50', '4π × 200<sup>2</sup>')}`, 'I = 9,9 × 10<sup>−5</sup> W·m<sup>−2</sup>')}À une distance double : 400 m.`,
    pq: 'La formule est donnée. C\'est la même question que pour les ondes sonores.',
    app: ['ondes-electromagnetiques', 'module_5', 'Exercices du chapitre'], av: [] },
  { id: 'bande', ref: '19.6', palier: 2, min: 20, nom: 'Vérifier qu\'une bande de fréquences suffit pour transmettre un signal',
    cours: 'page 2, « Transposition fréquentielle », plus le chapitre 17, page 2', ex: ['bande'],
    q: 'Un signal modulé en amplitude occupe la bande de F − f<sub>max</sub> à F + f<sub>max</sub>. Un canal a une largeur de 10 kHz. Suffit-il pour transmettre une musique qui monte à 15 kHz ?',
    r: `${l('largeur = 2 × f<sub>max</sub>', 'largeur = 2 × 15 = 30 kHz')}Non : il faudrait 30 kHz. Le canal ne transmet que les sons jusqu'à 5 kHz.`,
    pq: 'C\'est un raisonnement de sujet, à faire une fois la modulation comprise.',
    app: ['ondes-electromagnetiques', 'module_3_questions', 'Questions : la modulation'], av: ['transposition'] },
  { id: 'sujet-drone', palier: 2, min: 45, nom: 'Traiter un sujet type bac : piloter un drone',
    cours: 'pages 1 et 2', ex: ['drone'],
    q: 'Refais les questions 1, 2 et 4 de l\'{drone} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : les longueurs d\'onde et leurs bandes, les longueurs d\'antennes, puis la portée en isolant la distance dans la formule donnée.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['ondes-electromagnetiques', 'module_4_questions', 'Questions : les antennes'], av: ['vide', 'domaine', 'antenne', 'intensite'] },
  { id: 'sujet-emetteur', palier: 2, min: 45, nom: 'Traiter un sujet type bac : l\'émetteur grandes ondes',
    cours: 'pages 1 et 2, plus le chapitre 17', ex: ['emetteur'],
    q: 'Refais les questions 2, 3 et 5 de l\'{emetteur} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la longueur de l\'antenne, l\'écart entre les raies qui donne les fréquences du son, puis la largeur de la bande.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['ondes-electromagnetiques', 'module_3_questions', 'Questions : la modulation'], av: ['antenne', 'bande'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-voyager', palier: 3, min: 50, nom: 'Traiter un sujet long : Voyager 1, la sonde la plus lointaine',
    cours: 'page 1, plus les chapitres 6, 7, 10 et 12', ex: ['voyager'],
    q: 'Refais les questions 2, 6 et 8 de l\'{voyager} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la durée en heures, la loi de décroissance appliquée à la puissance, puis l\'intensité reçue sur Terre, extrêmement faible.',
    pq: 'Ce sujet reprend quatre autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['isoler', 'intensite'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['vide', 'longueur-onde', 'transposition', 'isoler', 'domaine', 'antenne', 'sujet-voyager'];

PARCOURS.lancer({
  titre: 'Ondes électromagnétiques', chapitre: 'Physique, Tle STI2D, chapitre 19', numero: 19,
  cle: 'ondes-electromagnetiques-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
