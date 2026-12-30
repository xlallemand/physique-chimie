/* ============================================================
   Parcours de travail, Tle spé, chapitre 7 : forces et mouvement (lois de Newton)
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr, vec } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction ; vec : nom d'un vecteur

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille du chapitre 7 suivie par l'application lois-newton
   (exercices 1 à 20, mêmes numéros). Le numéro affiché est la place dans cette liste.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   ------------------------------------------------------------ */
const EXERCICES = [
  ['bilans', `Bilans des forces`],
  ['skieurs', `Deux skieurs`],
  ['livre', `Livre sur un plan incliné`],
  ['roues', `Roues d'une voiture`],
  ['coordonnees', `Coordonnées de vecteurs`],
  ['projections', `Projections de v₀`, `Projections de vecteurs`],
  ['centre', `Centre de masse`],
  ['avion', `Avion de chasse`],
  ['parachutiste', `Chute d'un parachutiste`],
  ['golf', `Balle de golf qui ralentit`],
  ['caddie', `Caddie poussé`],
  ['soufflerie', `Parachutiste en soufflerie`],
  ['train', `Balle dans un train`],
  ['perchiste', `Course d'élan d'une perchiste`],
  ['skieur-lisse', `Skieur sans frottements`],
  ['philae', `Chute de l'atterrisseur Philae`],
  ['jouet', `Voiture-jouet sur une rampe`],
  ['jouet-guide', `Voiture-jouet : version guidée`],
  ['glycerol', `Bille dans le glycérol`],
  ['parapente', `Sujet de bac : vol d'un parapente`]
];

/* Écritures répétées */
const F = vec('F'), a = vec('a'), P = vec('P'), R = vec('R'), f = vec('f'), somme = `Σ${F}`, MS = 'm·s<sup>−1</sup>', MS2 = 'm·s<sup>−2</sup>', NK = 'N·kg<sup>−1</sup>';

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   Champs expliqués dans donnees/spe-10.js. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'lois', ref: '7.1', palier: 0, min: 25, nom: `Énoncer les trois lois de Newton`,
    cours: 'pages 4 à 6, II.1, II.3.a et II.4.a', ex: ['soufflerie', 'train:question a'],
    q: `Énonce les trois lois de Newton. N'oublie pas les conditions.`,
    r: `Première loi : dans un référentiel galiléen, si les forces qui s'exercent sur un système se compensent, il est immobile ou en mouvement rectiligne uniforme, et réciproquement.<br>Deuxième loi : dans un référentiel galiléen, pour un système de masse constante :` + l(`${somme} = m ${a}`) + `Troisième loi : deux objets A et B exercent l'un sur l'autre des forces opposées.` + l(`${F}<sub>A/B</sub> = −${F}<sub>B/A</sub>`),
    pq: `Ce sont les trois lois du chapitre. Les conditions (référentiel galiléen, masse constante) rapportent aussi des points.`,
    app: ['lois-newton', 'module_4a_cours', 'Cours : énoncé de la deuxième loi'], av: [] },
  { id: 'galileen', ref: '7.4', palier: 0, min: 15, nom: `Discuter du caractère galiléen d'un référentiel`,
    cours: 'page 4, II.2, et page 5, points 5 et 6', ex: ['train'],
    q: `Qu'est-ce qu'un référentiel galiléen ? Le référentiel terrestre l'est-il ? Et celui d'un bus qui freine ? Justifie.`,
    r: `C'est un référentiel dans lequel le principe d'inertie est vérifié.<br>Le référentiel terrestre peut être considéré comme galiléen si l'étude ne dure que quelques minutes.<br>Le bus qui freine ralentit par rapport au sol : son référentiel n'est pas galiléen.`,
    pq: `C'est une définition du cours. Il faut la citer avant d'utiliser une loi de Newton.`,
    app: ['lois-newton', 'module_2_cours', 'Cours : troisième loi et référentiel galiléen'], av: ['lois'] },
  { id: 'centre-masse', ref: '7.3', palier: 0, min: 10, nom: `Situer le centre de masse d'un système`,
    cours: 'page 1, I.1.b', ex: ['centre'],
    q: `Qu'est-ce que le centre de masse d'un système ? Où se trouve-t-il pour un disque homogène ? Et pour un marteau : plutôt vers la tête ou au milieu du manche ?`,
    r: `C'est la position moyenne de la répartition de la masse du système.<br>Disque homogène : au centre du disque, son centre de symétrie.<br>Marteau : vers la tête, là où se trouve la plus grande partie de la masse.`,
    pq: `C'est une définition du cours, courte à apprendre : c'est le mouvement de ce point que l'on étudie.`,
    app: ['lois-newton', 'module_1_cours', 'Cours : bilan des forces en résumé'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'bilan', ref: '7.2', palier: 1, min: 40, nom: `Faire le bilan des forces et les représenter`,
    cours: 'pages 1 à 3, I.2 à I.5', ex: ['bilans', 'skieurs', 'livre', 'roues'],
    q: `Un skieur descend une pente avec des frottements. Fais le bilan des forces et représente-les sur un schéma. D'où part chaque flèche ?`,
    r: `Le poids ${P} : vertical, vers le bas, à partir du centre de masse.<br>La réaction de la piste ${R} : perpendiculaire à la piste, vers le haut, à partir du contact.<br>Les frottements ${f} : parallèles à la piste, dans le sens opposé au mouvement, à partir du contact.<br>Il n'y a pas de « force de l'élan » : seuls les objets qui agissent sur le skieur comptent.`,
    pq: `C'est la première étape de tous les exercices de mécanique. Une force oubliée ou inventée fausse tout le reste.`,
    app: ['lois-newton', 'module_1_cours', 'Cours : bilan des forces en résumé'], av: [] },
  { id: 'trouver-acceleration', ref: '7.6', palier: 1, min: 45, nom: `Utiliser la deuxième loi de Newton pour trouver l'accélération`,
    cours: 'page 7, II.5.b', ex: ['avion', 'caddie', 'parachutiste:question a', 'skieur-lisse', 'philae:questions a et b'],
    q: `On pousse une caisse de 20 kg sur un sol horizontal avec une force horizontale de 50 N. Les frottements valent 10 N. Trouve son accélération en rédigeant toutes les étapes.`,
    r: `Système : la caisse. Référentiel : terrestre, supposé galiléen.<br>Le poids et la réaction du sol se compensent. Il reste la poussée et les frottements, de sens opposés.<br>D'après la deuxième loi de Newton, pour le système de masse constante, sur l'axe du mouvement :` + l('50 − 10 = m × a', `a = ${fr('40', '20')}`, `a = 2,0 ${MS2}`) + `L'accélération est dans le sens de la poussée.`,
    pq: `C'est la méthode la plus demandée de toute la mécanique au bac. La rédaction ne change jamais.`,
    app: ['lois-newton', 'module_4c_cours', 'Cours : accélération connaissant les forces'], av: ['lois', 'bilan'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'premiere-loi', ref: '7.8', palier: 2, min: 30, nom: `Utiliser la première loi de Newton (équilibre, mouvement rectiligne uniforme)`,
    cours: 'pages 4 et 5, II.3', ex: ['livre', 'soufflerie', 'glycerol:question 2.a'],
    q: `On tire une luge en ligne droite, à vitesse constante, sur un sol horizontal, avec une force horizontale de 30 N. Que valent les frottements ? Justifie avec une loi.`,
    r: `La luge a un mouvement rectiligne uniforme dans le référentiel terrestre supposé galiléen.<br>D'après la première loi de Newton, les forces se compensent.<br>Le poids et la réaction du sol se compensent, donc les frottements compensent la force de traction : ils valent 30 N, dans le sens opposé au mouvement.`,
    pq: `Les sujets la demandent pour un équilibre ou une vitesse constante. Il faut d'abord savoir faire un bilan des forces.`,
    app: ['lois-newton', 'module_3b_cours', 'Cours : six façons d\'utiliser le principe d\'inertie'], av: ['lois', 'bilan'] },
  { id: 'graphe-vitesse', palier: 2, min: 20, nom: `Trouver une accélération sur un graphe de vitesse, puis la résultante des forces`,
    cours: 'page 6, II.5.a, et chapitre 5, page 7', ex: ['perchiste'],
    q: `La vitesse d'une coureuse de 60 kg passe de 0 à ${n('8,0 ' + MS)} en 4,0 s, en ligne droite, et le graphe est une droite. Calcule son accélération, puis la valeur de la résultante des forces.`,
    r: l(`a = ${fr('Δv', 'Δt')}`, `a = ${fr('8,0', '4,0')}`, `a = 2,0 ${MS2}`) + l('ΣF = m × a', 'ΣF = 60 × 2,0', `ΣF = 1,2 × 10<sup>2</sup> N`),
    pq: `Il faut relier la cinématique du chapitre 5 et la deuxième loi de Newton : à faire quand les deux sont acquises.`,
    app: ['lois-newton', 'module_4_questions', 'Questions : deuxième loi de Newton'], av: ['trouver-acceleration'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'trouver-force', ref: '7.7', palier: 3, min: 30, nom: `Utiliser la deuxième loi de Newton pour trouver une force`,
    cours: 'page 6, II.5.a', ex: ['golf', 'jouet-guide', 'jouet'],
    q: `Une voiture de 1 000 kg freine en ligne droite. Sa vitesse passe de 20 à ${n('0 ' + MS)} en 5,0 s, à accélération constante. Donne la valeur, la direction et le sens de la résultante des forces.`,
    r: l(`a = ${fr('0 − 20', '5,0')}`, `a = −4,0 ${MS2}`) + l('ΣF = 1 000 × 4,0', 'ΣF = 4,0 × 10<sup>3</sup> N') + `Elle est dans la direction du mouvement et de sens opposé : la voiture ralentit.`,
    pq: `Les sujets partent bien plus souvent des forces que du mouvement. C'est la même loi, lue dans l'autre sens.`,
    app: ['lois-newton', 'module_4b_cours', 'Cours : résultante connaissant le mouvement'], av: ['trouver-acceleration'] },
  { id: 'projeter', ref: '7.5', palier: 3, min: 30, nom: `Trouver les coordonnées d'une force (projection)`,
    cours: 'pas dans le cours du chapitre 7 : reprends le chapitre 5, pages 2 et 3', ex: ['coordonnees', 'projections'],
    q: `Un objet est posé sur un plan incliné d'un angle α. L'axe x descend le long de la pente, l'axe y est perpendiculaire à la pente, vers le haut. Donne les coordonnées du poids. Vérifie ton résultat pour ${n('α = 0')}.`,
    r: l('P<sub>x</sub> = m × g × sin α', 'P<sub>y</sub> = −m × g × cos α') + `Pour α = 0, le plan est horizontal : ${n('P<sub>x</sub> = 0')} et ${n('P<sub>y</sub> = −m × g')}. C'est bien ce qu'on attend.`,
    pq: `Elle n'est utile que pour les plans inclinés et les vols planés, assez rares dans les sujets.`,
    app: ['lois-newton', 'module_4e_cours', 'Cours : projections sur des axes'], av: [] },
  { id: 'vitesse-limite', ref: '7.9', palier: 3, min: 40, nom: `Étudier une chute avec frottements et une vitesse limite`,
    cours: 'pages 4 et 5, II.3, et page 7, II.5.b', ex: ['parachutiste', 'glycerol'],
    q: `Un parachutiste de 80 kg tombe verticalement. Les frottements de l'air valent ${n('f = k × v')}, avec ${n('k = 100 kg·s<sup>−1</sup>')}. Pourquoi sa vitesse finit-elle par être constante ? Calcule cette vitesse limite. Donnée : ${n('g = 10 ' + NK)}.`,
    r: `Quand la vitesse augmente, les frottements augmentent, jusqu'à compenser le poids. La résultante est alors nulle : la vitesse ne change plus.` + l('m × g = k × v<sub>lim</sub>', `v<sub>lim</sub> = ${fr('80 × 10', '100')}`, `v<sub>lim</sub> = 8,0 ${MS}`),
    pq: `La situation combine les deux premières lois de Newton. Elle est rare dans les sujets.`,
    app: ['lois-newton', 'module_5', 'Exercices guidés pas à pas'], av: ['premiere-loi', 'trouver-acceleration'] },
  { id: 'sujet-parapente', palier: 3, min: 60, nom: `Traiter un sujet de bac avec projections : le vol d'un parapente`,
    cours: 'tout le chapitre, plus les vecteurs du chapitre 5', ex: ['parapente'],
    q: `Refais les questions 2, 4 et 5 de l'{parapente} sans regarder ta première rédaction.`,
    r: `Compare avec la correction papier : la nature du mouvement et son accélération, la projection sur la direction de la trajectoire, puis l'expression et la valeur du coefficient de traînée.`,
    pq: `Le sujet demande de projeter des forces sur un axe incliné : à garder pour quand tout le reste est solide.`,
    app: ['lois-newton', 'module_5', 'Exercices guidés pas à pas'], av: ['premiere-loi', 'projeter'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'lois', 'galileen',
  'bilan', 'trouver-acceleration',
  'premiere-loi', 'graphe-vitesse',
  'trouver-force'
];

PARCOURS.lancer({
  titre: 'Forces et mouvement (lois de Newton)', chapitre: 'Physique, Tle spé, chapitre 7', numero: 7,
  cle: 'lois-newton-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
