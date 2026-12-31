/* ============================================================
   Parcours de travail, Tle spé, chapitre 5 : cinématique
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr, vec } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction ; vec : nom d'un vecteur

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille du chapitre 5 suivie par l'application cinematique
   (exercices 1 à 16, mêmes numéros). Le numéro affiché est la place dans cette liste.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   ------------------------------------------------------------ */
const EXERCICES = [
  ['referentiel', `Choisir un référentiel`],
  ['derivees', `Dériver par rapport au temps`],
  ['point-plan', `Un point dans un plan`],
  ['mouvement-plan', `Un mouvement plan`],
  ['horaires', `Équations horaires`],
  ['espace', `Un mouvement dans l'espace`],
  ['dimension', `Analyse dimensionnelle`],
  ['lance-haut', `Objet lancé vers le haut`],
  ['graphiques', `Six graphiques, trois mouvements`],
  ['saut-ski', `Saut à ski`],
  ['caracteristiques', `Caractéristiques des vecteurs`],
  ['erreurs', `Trouver les erreurs`],
  ['manege', `Le manège`],
  ['terre', `La rotation de la Terre`],
  ['parachute', `Le saut en parachute`],
  ['grande-roue', `La grande roue`]
];

/* Écritures répétées */
const v = vec('v'), a = vec('a'), OM = vec('OM'), ut = vec('u') + '<sub>t</sub>', un = vec('u') + '<sub>n</sub>';
const vx = 'v<sub>x</sub>', vy = 'v<sub>y</sub>', ax = 'a<sub>x</sub>', ay = 'a<sub>y</sub>', MS = 'm·s<sup>−1</sup>', MS2 = 'm·s<sup>−2</sup>', t2 = 't<sup>2</sup>';

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   Champs expliqués dans donnees/spe-10.js. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'referentiel', ref: '5.1', palier: 0, min: 10, nom: `Choisir et nommer un référentiel`,
    cours: 'pages 1 et 2, I', ex: ['referentiel'],
    q: `Qu'est-ce qu'un référentiel ? Lequel choisis-tu pour étudier une planète autour du Soleil ? Un satellite de la Terre ? Une voiture ?`,
    r: `C'est un solide de référence par rapport auquel on étudie le mouvement, avec un repère d'espace et une horloge.<br>Planète : référentiel héliocentrique.<br>Satellite de la Terre : référentiel géocentrique.<br>Voiture : référentiel terrestre.`,
    pq: `C'est une définition du cours. Toute étude d'un mouvement commence par là.`,
    app: ['cinematique', 'module_1_cours', 'Cours : référentiel'], av: [] },
  { id: 'vecteurs', ref: '5.2', palier: 0, min: 25, nom: `Définir les vecteurs position, vitesse et accélération`,
    cours: 'pages 4 à 7, IV', ex: ['point-plan:questions a à c'],
    q: `Donne l'expression du vecteur vitesse en fonction du vecteur position, puis celle du vecteur accélération en fonction du vecteur vitesse, avec les unités. Comment le vecteur vitesse est-il placé par rapport à la trajectoire ?`,
    r: l(`${v} = ${fr('d' + OM, 'dt')}`, `${a} = ${fr('d' + v, 'dt')}`) + `La vitesse est en ${MS}, l'accélération en ${MS2}.<br>Le vecteur vitesse est tangent à la trajectoire, dans le sens du mouvement.`,
    pq: `Ce sont les définitions du chapitre. Toute la mécanique de l'année s'appuie dessus.`,
    app: ['cinematique', 'module_4b_cours', 'Cours : le vecteur vitesse'], av: [] },
  { id: 'mouvements', ref: '5.6', palier: 0, min: 40, nom: `Définir et reconnaître un mouvement (rectiligne, circulaire, uniforme, uniformément varié)`,
    cours: 'page 2, I.2.b, et page 10, VI', ex: ['saut-ski', 'caracteristiques', 'erreurs', 'parachute'],
    q: `Pour chaque mouvement, dis comment est le vecteur accélération : rectiligne uniforme ; rectiligne uniformément accéléré ; circulaire uniforme.`,
    r: `Rectiligne uniforme : l'accélération est nulle.<br>Rectiligne uniformément accéléré : l'accélération est constante, dans la direction et le sens de la vitesse.<br>Circulaire uniforme : l'accélération est dirigée vers le centre du cercle, sa valeur est constante. Elle n'est pas nulle, car la direction de la vitesse change.`,
    pq: `Ton cours le dit : ces mouvements sont à connaître. Les lois de Newton se servent de ce lien entre mouvement et accélération.`,
    app: ['cinematique', 'module_4c_cours', 'Cours : le vecteur accélération'], av: ['vecteurs'] },
  { id: 'frenet', ref: '5.5', palier: 0, min: 25, nom: `Connaître la vitesse et l'accélération dans le repère de Frenet`,
    cours: 'page 9, V', ex: ['manege:questions 1 et 2', 'terre:question 1.c'],
    q: `Pour un mouvement circulaire, donne l'expression des vecteurs vitesse et accélération dans le repère de Frenet, en fonction de la vitesse et du rayon. Que devient l'accélération si le mouvement est uniforme ? Calcule-la pour ${n('v = 10 ' + MS)} et ${n('r = 20 m')}.`,
    r: l(`${v} = v ${ut}`, `${a} = ${fr('dv', 'dt')} ${ut} + ${fr('v<sup>2</sup>', 'r')} ${un}`) + `Mouvement uniforme : v est constante, il ne reste que la partie dirigée vers le centre.` + l(`a = ${fr('v<sup>2</sup>', 'r')}`, `a = ${fr('10<sup>2</sup>', '20')}`, `a = 5,0 ${MS2}`),
    pq: `C'est une formule du cours. Elle est indispensable pour étudier les satellites et les planètes.`,
    app: ['cinematique', 'module_5_cours', 'Cours : le repère de Frenet'], av: ['vecteurs'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'deriver', palier: 1, min: 20, nom: `Dériver une fonction du temps`,
    cours: 'pages 3 et 4, III', ex: ['derivees'],
    q: `Dérive par rapport au temps : ${n(`x(t) = 4${t2} + 3t + 2`)} ; ${n('y(t) = 5')} ; ${n('z(t) = −6t + 1')}.`,
    r: l(`${fr('dx', 'dt')} = 8t + 3`, `${fr('dy', 'dt')} = 0`, `${fr('dz', 'dt')} = −6`),
    pq: `C'est l'outil de base du chapitre : sans lui, on ne peut calculer ni la vitesse, ni l'accélération.`,
    app: ['cinematique', 'module_3b_cours', 'Cours : dériver en physique'], av: [] },
  { id: 'norme', palier: 1, min: 15, nom: `Calculer la valeur d'un vecteur à partir de ses coordonnées`,
    cours: 'page 6, IV.2.d, et page 7, IV.3.d', ex: ['horaires:questions d et e'],
    q: `Un vecteur vitesse a pour coordonnées ${n(`${vx} = 3,0 ${MS}`)} et ${n(`${vy} = −4,0 ${MS}`)}. Calcule la valeur de la vitesse.`,
    r: l(`v = √(${vx}<sup>2</sup> + ${vy}<sup>2</sup>)`, 'v = √(3,0<sup>2</sup> + (−4,0)<sup>2</sup>)', 'v = √25', `v = 5,0 ${MS}`),
    pq: `C'est un geste de base, à réussir sans hésiter : il termine presque toutes les questions sur la vitesse.`,
    app: ['cinematique', 'module_2b_cours', 'Cours : module d\'un vecteur et trigonométrie'], av: [] },

  /* ---------- Réussir au bac ---------- */
  { id: 'coordonnees', ref: '5.3', palier: 2, min: 45, nom: `Obtenir les coordonnées de la vitesse et de l'accélération en dérivant`,
    cours: 'pages 5 et 7, IV.2.b et IV.3.b', ex: ['point-plan', 'mouvement-plan', 'horaires', 'espace'],
    q: `Un point a pour coordonnées ${n(`x(t) = 2${t2} + 1`)} et ${n('y(t) = 3t')}, en mètres et en secondes. Trouve les coordonnées de sa vitesse et de son accélération. Calcule la valeur de la vitesse à ${n('t = 1,0 s')}.`,
    r: l(`${vx} = 4t`, `${vy} = 3`) + l(`${ax} = 4`, `${ay} = 0`) + `À t = 1,0 s :` + l(`v = √(4,0<sup>2</sup> + 3,0<sup>2</sup>)`, `v = 5,0 ${MS}`),
    pq: `Les sujets le demandent dès qu'ils donnent des équations horaires. Il faut d'abord savoir dériver et calculer une norme.`,
    app: ['cinematique', 'module_4c_questions', 'Questions sur le vecteur accélération'], av: ['vecteurs', 'deriver', 'norme'] },
  { id: 'graphe', ref: '5.7', palier: 2, min: 30, nom: `Exploiter un graphe de vitesse ou de position`,
    cours: 'page 7, IV.3.a, et page 3, III.1 (nombre dérivé et tangente)', ex: ['graphiques', 'parachute'],
    q: `Dans un mouvement rectiligne, la vitesse passe de 2,0 à ${n('8,0 ' + MS)} entre 0 et 3,0 s, et son graphe est une droite. Quelle est la nature du mouvement ? Calcule l'accélération. Que lit-on sur la pente d'un graphe de position ?`,
    r: `La vitesse augmente de façon régulière : le mouvement est rectiligne uniformément accéléré.` + l(`a = ${fr('Δv', 'Δt')}`, `a = ${fr('8,0 − 2,0', '3,0')}`, `a = 2,0 ${MS2}`) + `La pente du graphe de position donne la vitesse.`,
    pq: `Les sujets donnent souvent un graphe à la place d'une formule. La pente se lit comme une dérivée.`,
    app: ['cinematique', 'module_4c_cours', 'Cours : le vecteur accélération'], av: ['mouvements'] },
  { id: 'pointage', ref: '5.4', palier: 2, min: 40, nom: `Exploiter une chronophotographie : calculer et tracer vitesse et accélération`,
    cours: 'page 6, IV.2.e et f, et page 8, IV.3.e et f', ex: ['grande-roue'],
    q: `Sur une chronophotographie, deux positions successives sont séparées de 0,10 s. La distance réelle entre M<sub>3</sub> et M<sub>4</sub> est de 25 cm. Calcule la vitesse en M<sub>3</sub>. Comment construis-tu ensuite le vecteur accélération en M<sub>3</sub> ?`,
    r: l(`v<sub>3</sub> = ${fr('M<sub>3</sub>M<sub>4</sub>', 'Δt')}`, `v<sub>3</sub> = ${fr('0,25', '0,10')}`, `v<sub>3</sub> = 2,5 ${MS}`) + `On trace le vecteur ${n(`Δ${v} = ${v}<sub>4</sub> − ${v}<sub>3</sub>`)}. L'accélération a la même direction et le même sens. Sa valeur est la longueur de ce vecteur, lue avec l'échelle des vitesses, divisée par la durée.`,
    pq: `La méthode est longue mais toujours la même. Elle demande d'être à l'aise avec les vecteurs vitesse et accélération.`,
    app: ['cinematique', 'module_4d_cours', 'Cours : détermination expérimentale de la vitesse et de l\'accélération'], av: ['vecteurs'] },
  { id: 'periode', palier: 2, min: 25, nom: `Étudier un mouvement circulaire uniforme à partir de la durée d'un tour`,
    cours: 'page 9, V.4', ex: ['manege:questions 2 et 3', 'terre'],
    q: `Un point tourne à vitesse constante sur un cercle de rayon 5,0 m. Il fait un tour en 10 s. Calcule sa vitesse, puis son accélération.`,
    r: l(`v = ${fr('2π × r', 'T')}`, `v = ${fr('2π × 5,0', '10')}`, `v = 3,1 ${MS}`) + l(`a = ${fr('v<sup>2</sup>', 'r')}`, `a = ${fr('3,14<sup>2</sup>', '5,0')}`, `a = 2,0 ${MS2}`),
    pq: `C'est la formule de Frenet appliquée à une situation. Tu referas ce calcul pour chaque satellite.`,
    app: ['cinematique', 'module_5_questions', 'Questions sur le repère de Frenet'], av: ['frenet'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'changement-sens', palier: 3, min: 25, nom: `Trouver la date où un objet lancé vers le haut change de sens`,
    cours: 'pages 5 à 7, IV', ex: ['lance-haut'],
    q: `L'altitude d'une balle est ${n(`z(t) = −5,0${t2} + 10t + 2,0`)}, en mètres et en secondes. À quelle date sa vitesse s'annule-t-elle ? Quelle est alors son altitude ?`,
    r: l('v<sub>z</sub> = −10t + 10', 'v<sub>z</sub> = 0 donc t = 1,0 s') + l('z(1,0) = −5,0 + 10 + 2,0', 'z(1,0) = 7,0 m') + `C'est le point le plus haut.`,
    pq: `Il faut traduire une phrase par une équation. Cette idée reviendra dans tout le chapitre 8.`,
    app: ['cinematique', 'module_6', 'Exercices guidés pas à pas'], av: ['coordonnees'] },
  { id: 'dimensions', palier: 3, min: 20, nom: `Trouver l'unité et le sens physique des coefficients d'une équation horaire`,
    cours: 'pages 5 et 7, unités', ex: ['dimension'],
    q: `Une position s'écrit ${n(`x(t) = 3,0${t2} + 2,0t + 1,0`)}, en mètres et en secondes. Quelles sont les unités des trois coefficients ? Que représente chacun ?`,
    r: `Chaque terme doit être en mètres.<br>3,0 est en ${MS2} : c'est la moitié de l'accélération.<br>2,0 est en ${MS} : c'est la vitesse initiale.<br>1,0 est en m : c'est la position initiale.`,
    pq: `Les sujets posent rarement la question. C'est un très bon moyen de vérifier un résultat.`,
    app: ['cinematique', 'module_6', 'Exercices guidés pas à pas'], av: ['coordonnees'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'vecteurs', 'mouvements', 'frenet',
  'deriver', 'norme',
  'coordonnees', 'graphe',
  'changement-sens'
];

PARCOURS.lancer({
  titre: 'Cinématique', chapitre: 'Physique, Tle spé, chapitre 5', numero: 5,
  cle: 'cinematique-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
