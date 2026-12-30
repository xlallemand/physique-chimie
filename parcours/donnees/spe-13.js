/* ============================================================
   Parcours de travail, Tle spé, chapitre 13 : mouvements des satellites et des planètes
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
  ['rond-point', 'Repère de Frenet – Mouvement circulaire uniforme'],
  ['manege', 'Repère de Frenet – Mouvement circulaire accéléré'],
  ['terre-lune', 'Loi de gravitation – Terre et Lune'],
  ['station', 'Loi de gravitation – Dans la station spatiale'],
  ['demonstration', 'Mouvement circulaire uniforme – Démonstration à connaître'],
  ['acceleration-terre', 'Mouvement circulaire uniforme – Exploiter l\'accélération'],
  ['vitesse', 'Vitesse d\'un satellite – Établir et calculer'],
  ['altitude', 'Vitesse d\'un satellite – Trouver une altitude'],
  ['periode', 'Période de révolution – Établir et calculer'],
  ['lune', 'Période de révolution – La Lune'],
  ['ellipse', 'Première loi de Kepler – Orbite elliptique'],
  ['trajectoires', 'Première loi de Kepler – Trajectoires possibles'],
  ['aires', 'Deuxième loi de Kepler – Loi des aires'],
  ['vitesses-extremes', 'Deuxième loi de Kepler – Vitesses extrêmes'],
  ['verification', 'Troisième loi de Kepler – Vérification'],
  ['trouver-periode', 'Troisième loi de Kepler – Trouver une période'],
  ['cas-circulaire', 'Établir la troisième loi – Cas circulaire'],
  ['peser', 'Établir la troisième loi – Peser une planète'],
  ['geo-altitude', 'Satellite géostationnaire – Altitude'],
  ['television', 'Satellite géostationnaire – Télévision'],
  ['galileo', 'Le système Galileo'],
  ['jupiter', 'Jupiter, ses lunes et la sonde Juno'],
  ['mars', 'Voyage vers Mars'],
  ['trou-noir', 'Le trou noir au centre de la Galaxie']
];

/* Écritures répétées */
const MT = 'M<sub>T</sub>', un = '<span class="nw">u<sub>n</sub></span>', G = 'G';
const vec = x => `<span class="nw">vecteur ${x}</span>`;
const rac = x => `√(${x})`;                                    // racine carrée
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10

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
  { id: 'frenet', palier: 0, min: 20, nom: 'Connaître les coordonnées de l\'accélération dans le repère de Frenet',
    cours: 'page 1, I', ex: ['rond-point', 'manege'],
    q: 'Donne les deux coordonnées de l\'accélération dans le repère de Frenet pour un mouvement circulaire de rayon r. Que deviennent-elles si le mouvement est uniforme ?',
    r: l(`a<sub>t</sub> = ${fr('dv', 'dt')}`, `a<sub>n</sub> = ${fr('v<sup>2</sup>', 'r')}`) + `Si le mouvement est uniforme, v est constante, donc a<sub>t</sub> = 0. L'accélération est dirigée vers le centre.`,
    pq: 'Ce sont deux formules du cours. Sans elles, on ne peut pas montrer que le mouvement d\'un satellite est uniforme.',
    app: ['satellites-planetes', 'module_1a_cours', 'Cours : rappels sur le repère de Frenet'], av: [] },
  { id: 'gravitation', ref: '13.1', palier: 0, min: 20, nom: 'Exprimer la force de gravitation (valeur et vecteur)',
    cours: 'page 1, II, et page 2, III.1', ex: ['terre-lune', 'station'],
    q: `Donne l'expression de la valeur de la force exercée par la Terre sur un satellite de masse m, en fonction des masses et de la distance. Quelle distance faut-il prendre ? Écris ensuite cette force sous forme vectorielle dans le repère de Frenet.`,
    r: l(`F = G × ${fr('m × ' + MT, 'r<sup>2</sup>')}`) + 'r est la distance entre le centre de la Terre et le satellite : rayon de la Terre plus altitude.<br>La force est dirigée du satellite vers le centre de la Terre, donc dans le sens du vecteur unitaire normal :' + l(`<b>F</b> = G × ${fr('m × ' + MT, 'r<sup>2</sup>')} <b>u<sub>n</sub></b>`) + '(Les vecteurs sont écrits en gras : sur ta feuille, mets une flèche.)',
    pq: 'C\'est la formule de départ de tout le chapitre, et l\'une des plus demandées.',
    app: ['satellites-planetes', 'module_1b_cours', 'Cours : gravitation universelle'], av: [] },
  { id: 'trois-lois', ref: '13.5', palier: 0, min: 20, nom: 'Énoncer les trois lois de Kepler',
    cours: 'page 3, IV.1, IV.2 et IV.3', ex: ['ellipse:question 1', 'aires:question 1', 'verification:question 1'],
    q: 'Énonce les trois lois de Kepler.',
    r: '1. Loi des orbites : dans le référentiel héliocentrique, la trajectoire d\'une planète est une ellipse dont le centre du Soleil est un foyer.<br>2. Loi des aires : le segment qui relie le Soleil à la planète balaye des aires égales pendant des durées égales.<br>3. Loi des périodes : pour toutes les planètes, le carré de la période est proportionnel au cube du demi-grand axe.' + l(`${fr('T<sup>2</sup>', 'a<sup>3</sup>')} = constante`),
    pq: 'Ce sont des lois à savoir énoncer mot pour mot. Les sujets les demandent avant de les faire utiliser.',
    app: ['satellites-planetes', 'module_2a_cours', 'Cours : loi des orbites et loi des aires'], av: [] },
  { id: 'geostationnaire', ref: '13.9', palier: 0, min: 20, nom: 'Connaître le satellite géostationnaire',
    cours: 'page 4, IV.4', ex: ['geo-altitude:questions 1 et 2', 'television'],
    q: 'Qu\'est-ce qu\'un satellite géostationnaire ? Quelles sont les deux conditions sur son orbite ? Donne l\'ordre de grandeur de son altitude.',
    r: 'C\'est un satellite immobile par rapport à un point de la surface de la Terre.<br>Son orbite est dans le plan de l\'équateur.<br>Sa période est égale à la période de rotation de la Terre, soit environ 24 h.<br>Son altitude est d\'environ 36 000 km.',
    pq: 'C\'est une définition du cours, courte à apprendre, qui rapporte des points sans calcul.',
    app: ['satellites-planetes', 'module_2c_cours', 'Cours : satellite géostationnaire'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'uniforme', ref: '13.2', palier: 1, min: 35, nom: 'Établir l\'accélération et montrer qu\'un mouvement circulaire est uniforme',
    cours: 'page 2, III.1 et III.2', ex: ['demonstration', 'acceleration-terre'],
    q: 'Un satellite est en orbite circulaire autour de la Terre. Établis l\'expression de son accélération, puis montre que son mouvement est uniforme.',
    r: 'Référentiel géocentrique supposé galiléen, système : le satellite de masse m. Seule force : l\'attraction de la Terre.' + l('Deuxième loi de Newton : <b>F</b> = m <b>a</b>', `<b>a</b> = ${fr('G × ' + MT, 'r<sup>2</sup>')} <b>u<sub>n</sub></b>`) + 'Dans le repère de Frenet :' + l(`<b>a</b> = ${fr('dv', 'dt')} <b>u<sub>t</sub></b> + ${fr('v<sup>2</sup>', 'r')} <b>u<sub>n</sub></b>`) + 'On compare les deux expressions :' + l(`${fr('dv', 'dt')} = 0`) + 'La valeur de la vitesse est constante : le mouvement est uniforme.',
    pq: 'Ton cours le dit : il faut savoir le démontrer. La vitesse et la période se trouvent à partir de là.',
    app: ['satellites-planetes', 'module_1c_cours', 'Cours : un mouvement circulaire uniforme'], av: ['frenet', 'gravitation'] },
  { id: 'vitesse', ref: '13.3', palier: 1, min: 30, nom: 'Établir et utiliser l\'expression de la vitesse d\'un satellite',
    cours: 'page 2, III.3', ex: ['vitesse', 'altitude'],
    q: `Établis l'expression de la vitesse d'un satellite en orbite circulaire en fonction de r. Calcule-la pour ${n('r = 7,0 × ' + p10('6') + ' m')}. Données : ${n('G = 6,67 × ' + p10('−11') + ' N·m<sup>2</sup>·kg<sup>−2</sup>')} et ${n(MT + ' = 5,97 × ' + p10('24') + ' kg')}.`,
    r: l(`${fr('v<sup>2</sup>', 'r')} = ${fr('G × ' + MT, 'r<sup>2</sup>')}`, `v<sup>2</sup> = ${fr('G × ' + MT, 'r')}`, `v = ${rac(fr('G × ' + MT, 'r'))}`, `v = 7,5 × ${p10('3')} m·s<sup>−1</sup>`) + 'Plus le satellite est loin, plus il est lent. Sa masse n\'intervient pas.',
    pq: 'C\'est la suite directe de la démonstration, et l\'une des questions les plus fréquentes. Elle sert ensuite à trouver la période.',
    app: ['satellites-planetes', 'module_1d_cours', 'Cours : vitesse et période'], av: ['uniforme'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'periode', ref: '13.4', palier: 2, min: 30, nom: 'Établir et utiliser l\'expression de la période de révolution',
    cours: 'page 2, III.4', ex: ['periode', 'lune'],
    q: `Exprime la période de révolution en fonction de r et de v, puis en fonction de r, G et ${MT}. Calcule-la, en minutes, pour ${n('r = 7,0 × ' + p10('6') + ' m')} et ${n('v = 7,5 × ' + p10('3') + ' m·s<sup>−1</sup>')}.`,
    r: l(`T = ${fr('2πr', 'v')}`, `T = 2πr × ${rac(fr('r', 'G × ' + MT))}`, `T = 2π × ${rac(fr('r<sup>3</sup>', 'G × ' + MT))}`) + l(`T = ${fr('2π × 7,0 × ' + p10('6'), '7,5 × ' + p10('3'))}`, `T = 5,9 × ${p10('3')} s`, 'T = 98 min'),
    pq: 'Les sujets le demandent juste après la vitesse : il faut d\'abord savoir établir celle-ci.',
    app: ['satellites-planetes', 'module_1d_cours', 'Cours : vitesse et période'], av: ['vitesse'] },
  { id: 'etablir-kepler', ref: '13.7', palier: 2, min: 25, nom: 'Établir la troisième loi de Kepler (orbite circulaire)',
    cours: 'page 3, IV.3', ex: ['cas-circulaire'],
    q: 'À partir de l\'expression de la période, établis la troisième loi de Kepler pour une orbite circulaire autour de la Terre. De quoi dépend la constante ?',
    r: l(`T = 2π × ${rac(fr('r<sup>3</sup>', 'G × ' + MT))}`, `T<sup>2</sup> = ${fr('4π<sup>2</sup> × r<sup>3</sup>', 'G × ' + MT)}`, `${fr('T<sup>2</sup>', 'r<sup>3</sup>')} = ${fr('4π<sup>2</sup>', 'G × ' + MT)}`) + 'La constante ne dépend que de la masse de l\'astre central.',
    pq: 'C\'est une démonstration courte, mais elle vient au bout de la chaîne accélération, vitesse, période.',
    app: ['satellites-planetes', 'module_2b_cours', 'Cours : loi des périodes'], av: ['trois-lois', 'periode'] },
  { id: 'exploiter-kepler', ref: '13.8', palier: 2, min: 40, nom: 'Exploiter la troisième loi de Kepler (période, distance, masse d\'un astre)',
    cours: 'page 3, IV.3', ex: ['verification', 'trouver-periode', 'peser'],
    q: 'Une planète tourne autour du Soleil à une distance 4 fois plus grande que la Terre. Quelle est la durée de son année ?',
    r: l(`${fr('T<sup>2</sup>', 'a<sup>3</sup>')} = ${fr('T<sub>T</sub><sup>2</sup>', 'a<sub>T</sub><sup>3</sup>')}`, `T<sup>2</sup> = T<sub>T</sub><sup>2</sup> × (${fr('a', 'a<sub>T</sub>')})<sup>3</sup>`, 'T<sup>2</sup> = 1<sup>2</sup> × 4<sup>3</sup> = 64', 'T = 8 ans'),
    pq: 'Les sujets s\'en servent pour trouver une période, une distance ou une masse. Il faut d\'abord connaître la loi.',
    app: ['satellites-planetes', 'module_2_questions', 'Questions : lois de Kepler'], av: ['trois-lois'] },
  { id: 'sujet-galileo', palier: 2, min: 50, nom: 'Traiter un sujet type bac : le système Galileo',
    cours: 'tout le chapitre', ex: ['galileo'],
    q: 'Refais les questions 3, 4, 5 et 8 de l\'{galileo} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la rédaction complète du mouvement uniforme, la vitesse avec la bonne distance, la période en heures, puis le rayon trouvé avec la troisième loi.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['satellites-planetes', 'module_3', 'Exercices guidés'], av: ['geostationnaire', 'periode', 'exploiter-kepler'] },
  { id: 'sujet-jupiter', palier: 2, min: 50, nom: 'Traiter un sujet type bac : Jupiter, ses lunes et la sonde Juno',
    cours: 'pages 2 et 3', ex: ['jupiter'],
    q: 'Refais les questions 2, 4, 5 et 9 de l\'{jupiter} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la troisième loi établie pour Jupiter, le coefficient directeur avec son unité, la masse de la planète, puis le demi-grand axe de l\'orbite de Juno.',
    pq: 'Ce sujet fait peser une planète avec un graphique : il suppose que la troisième loi est bien maîtrisée.',
    app: null, av: ['vitesse', 'etablir-kepler', 'exploiter-kepler'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'orbites-aires', ref: '13.6', palier: 3, min: 40, nom: 'Exploiter la première et la deuxième lois de Kepler',
    cours: 'page 3, IV.1 et IV.2', ex: ['ellipse:questions 2, 3 et 4', 'trajectoires', 'aires:questions 2, 3 et 4', 'vitesses-extremes'],
    q: 'Une comète passe au plus près du Soleil à 1,0 unité astronomique (ua), et au plus loin à 9,0 ua. Calcule le demi-grand axe de son orbite. Où va-t-elle le plus vite ? Justifie.',
    r: l('2a = 1,0 + 9,0', 'a = 5,0 ua') + 'Elle va le plus vite au point le plus proche du Soleil. Pendant une même durée, l\'aire balayée est la même : si la distance au Soleil est plus petite, l\'arc parcouru doit être plus long.',
    pq: 'Les sujets étudient presque toujours des orbites circulaires : l\'ellipse est plus rare.',
    app: ['satellites-planetes', 'module_2_simulation', 'Animation : lois de Kepler'], av: ['trois-lois'] },
  { id: 'altitude-geo', palier: 3, min: 20, nom: 'Calculer l\'altitude d\'un satellite géostationnaire',
    cours: 'page 4, IV.4 et application V', ex: ['geo-altitude:questions 3 et 4'],
    q: `Explique, sans calcul numérique, comment trouver l'altitude d'un satellite géostationnaire à partir de sa période, de la masse et du rayon de la Terre.`,
    r: l(`${fr('T<sup>2</sup>', 'r<sup>3</sup>')} = ${fr('4π<sup>2</sup>', 'G × ' + MT)}`, `r<sup>3</sup> = ${fr('G × ' + MT + ' × T<sup>2</sup>', '4π<sup>2</sup>')}`) + 'On prend la racine cubique pour avoir r, puis on retire le rayon de la Terre :' + l('h = r − R<sub>T</sub>'),
    pq: 'Il faut isoler un cube et ne pas oublier le rayon de la Terre : c\'est un calcul plus long que les autres.',
    app: ['satellites-planetes', 'module_2c_cours', 'Cours : satellite géostationnaire'], av: ['geostationnaire', 'etablir-kepler'] },
  { id: 'sujet-mars', palier: 3, min: 55, nom: 'Traiter un sujet long : voyage vers Mars',
    cours: 'tout le chapitre', ex: ['mars'],
    q: 'Refais les questions 2, 3, 6 et 10 de l\'{mars} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le demi-grand axe de l\'orbite de transfert, la durée du voyage (une demi-période), la vitesse autour de Mars, puis l\'altitude du satellite relais.',
    pq: 'La trajectoire de transfert est une situation nouvelle : ce sujet suppose que tout le reste est solide.',
    app: null, av: ['orbites-aires', 'altitude-geo'] },
  { id: 'sujet-trou-noir', palier: 3, min: 55, nom: 'Traiter un sujet long sur plusieurs chapitres : le trou noir au centre de la Galaxie',
    cours: 'page 3, IV, plus énergie cinétique, effet Doppler et diffraction', ex: ['trou-noir'],
    q: 'Refais les questions 2, 3 et 6 de l\'{trou-noir} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la distance maximale sur l\'ellipse, la masse de l\'astre central en masses solaires, puis la vitesse au point le plus éloigné.',
    pq: 'Ce sujet demande aussi trois autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['exploiter-kepler', 'orbites-aires'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'gravitation', 'frenet', 'trois-lois',
  'uniforme', 'vitesse',
  'periode', 'exploiter-kepler',
  'orbites-aires'
];

PARCOURS.lancer({
  titre: 'Mouvements des satellites et des planètes', chapitre: 'Physique, Tle spé, chapitre 13', numero: 13,
  cle: 'satellites-planetes-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
