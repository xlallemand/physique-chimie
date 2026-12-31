/* ============================================================
   Parcours de travail, Tle spé, chapitre 8 : mouvement dans un champ uniforme
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr, vec } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction ; vec : nom d'un vecteur

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille du chapitre 8 suivie par l'application champ-uniforme.
   À cause des exercices « 1 bis » et « 2 bis », le repère de chaque exercice est écrit
   en quatrième position : il faut le changer si la feuille change.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent, repère]
   ------------------------------------------------------------ */
const EXERCICES = [
  ['chute', `Chute libre`, '', 'Exercice 1'],
  ['chute-bis', `Chute libre, autre repère`, '', 'Exercice 1 bis'],
  ['chute-angle', `Chute libre avec un angle`, '', 'Exercice 2'],
  ['chute-angle-bis', `Chute libre avec un angle, autre repère`, '', 'Exercice 2 bis'],
  ['trajectoire', `Vitesse et accélération sur une trajectoire`, '', 'Exercice 3'],
  ['bille-horizontale', `Bille lancée horizontalement`, '', 'Exercice 4'],
  ['bille-45', `Bille lancée à 45°`, '', 'Exercice 5'],
  ['bille-balle', `Une bille et une balle`, '', 'Exercice 6'],
  ['tennis', `Balle de tennis`, '', 'Exercice 7'],
  ['trebuchet', `Le trébuchet`, '', 'Exercice 8'],
  ['placer-vecteurs', `Placer les vecteurs`, '', 'Exercice 9'],
  ['proton', `Accélération d'un proton`, '', 'Exercice 10'],
  ['deflexion', `Déflexion électrique`, '', 'Exercice 11'],
  ['van-de-graaff', `Accélérateur de Van de Graaff`, '', 'Exercice 12'],
  ['plomb', `Accélération d'ions plomb`, '', 'Exercice 13'],
  ['electron', `Masse de l'électron`, '', 'Exercice 14'],
  ['javelot', `Lancer saturnien du javelot`, '', 'Exercice 15'],
  ['airbus', `L'Airbus A300 Zéro-G`, '', 'Exercice 16']
];

/* Écritures répétées */
const F = vec('F'), a = vec('a'), g = vec('g'), E = vec('E'), v0 = 'v<sub>0</sub>', vx = 'v<sub>x</sub>', vy = 'v<sub>y</sub>', ax = 'a<sub>x</sub>', ay = 'a<sub>y</sub>';
const t2 = 't<sup>2</sup>', x2 = 'x<sup>2</sup>', MS = 'm·s<sup>−1</sup>', MS2 = 'm·s<sup>−2</sup>', demi = fr('1', '2');
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   Champs expliqués dans donnees/spe-10.js. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'etapes', palier: 0, min: 15, nom: `Citer les étapes qui mènent des forces à la position`,
    cours: 'pages 1 et 2, I.1 et I.3', ex: ['chute'],
    q: `Cite dans l'ordre les étapes pour trouver la position d'un objet à partir des forces qu'il subit. À quoi servent les conditions initiales ?`,
    r: `Système, schéma, référentiel et repère.<br>Bilan des forces.<br>Deuxième loi de Newton : on trouve l'accélération.<br>On cherche une primitive : on trouve la vitesse.<br>On cherche encore une primitive : on trouve la position.<br>Les conditions initiales (vitesse et position à ${n('t = 0')}) donnent la valeur des constantes.`,
    pq: `Ce plan est le même dans tous les exercices du chapitre. Le connaître, c'est déjà savoir par où commencer.`,
    app: ['champ-uniforme', 'module_1_cours', 'Cours : de l\'accélération à la position'], av: [] },
  { id: 'force-electrique', ref: '8.5', palier: 0, min: 25, nom: `Connaître l'expression de la force électrique en fonction de la charge et du champ ; tracer champ et force`,
    cours: 'page 10, III.1 et III.2.a', ex: ['placer-vecteurs:question 1', 'proton:question 1.a', 'deflexion:question b'],
    q: `Donne l'expression vectorielle de la force électrique en fonction de la charge et du champ. Dans un condensateur, vers quelle plaque pointe le champ ? Dans quel sens est la force pour un proton ? Et pour un électron ?`,
    r: l(`${F} = q ${E}`) + `F en N, q en C, E en V·m<sup>−1</sup>.<br>Le champ va de la plaque positive vers la plaque négative.<br>Proton (q positive) : la force est dans le sens du champ.<br>Électron (q négative) : la force est dans le sens opposé au champ.`,
    pq: `C'est une formule du cours. Tout ce qui concerne les particules chargées part de là.`,
    app: ['champ-uniforme', 'module_4a_cours', 'Cours : champ électrique et condensateur plan'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  // 8.1 est de niveau 4 ; elle monte ici, car il faut des primitives pour établir les équations horaires
  { id: 'primitives', ref: '8.1', palier: 1, min: 25, nom: `Trouver une primitive et la constante avec les conditions initiales`,
    cours: 'pages 1 et 2, I.2', ex: ['chute', 'chute-bis'],
    q: `Une accélération vaut ${n(ay + ' = −10')}. À ${n('t = 0')}, on a ${n(vy + '(0) = 5,0')} et ${n('y(0) = 2,0')} (unités du système international). Trouve ${n(vy + '(t)')}, puis ${n('y(t)')}.`,
    r: l(`${vy} = −10t + C<sub>1</sub>`, `${vy}(0) = 5,0 donc C<sub>1</sub> = 5,0`, `${vy} = −10t + 5,0`) + l(`y = −5,0${t2} + 5,0t + C<sub>2</sub>`, 'y(0) = 2,0 donc C<sub>2</sub> = 2,0', `y = −5,0${t2} + 5,0t + 2,0`),
    pq: `C'est l'outil mathématique du chapitre : sans lui, on ne peut établir aucune équation horaire.`,
    app: ['champ-uniforme', 'module_1_questions', 'Questions : de l\'accélération à la position'], av: [] },
  { id: 'equations-horaires', ref: '8.2', palier: 1, min: 50, nom: `Établir l'accélération, puis les équations horaires, dans le champ de pesanteur`,
    cours: 'pages 4 à 9, II.2 à II.4', ex: ['chute', 'chute-angle', 'chute-angle-bis', 'trebuchet:questions a à e'],
    q: `On lance une balle du point O, à la vitesse ${v0}, avec un angle α au-dessus de l'horizontale. L'axe y est vertical, vers le haut. On néglige l'air. Établis les coordonnées de l'accélération, puis celles de la vitesse et de la position.`,
    r: `La balle n'est soumise qu'à son poids, dans le référentiel terrestre supposé galiléen.` + l(`m ${a} = m ${g}`, `${a} = ${g}`) + l(`${ax} = 0`, `${ay} = −g`) + l(`${vx} = ${v0} cos α`, `${vy} = −g t + ${v0} sin α`) + l(`x = (${v0} cos α) t`, `y = −${demi} g ${t2} + (${v0} sin α) t`),
    pq: `C'est la démonstration la plus demandée en mécanique. Elle est à savoir refaire en entier, sans modèle.`,
    app: ['champ-uniforme', 'module_3c_cours', 'Cours : vitesse initiale quelconque'], av: ['etapes', 'primitives'] },
  { id: 'exploiter', ref: '8.4', palier: 1, min: 60, nom: `Exploiter les équations du mouvement (hauteur maximale, portée, durée, vitesse)`,
    cours: 'page 5, b, page 7, d et e', ex: ['trajectoire', 'bille-horizontale', 'bille-45', 'bille-balle', 'tennis'],
    q: `Traduis chaque phrase par une équation : « la balle touche le sol » ; « la balle est au plus haut ». Puis calcule la durée de chute et la vitesse d'arrivée d'une balle lâchée d'une hauteur de 20 m. Donnée : ${n('g = 10 ' + MS2)}.`,
    r: l('Au sol : y = 0', `Au plus haut : ${vy} = 0`) + l(`y = −5,0${t2} + 20`, `−5,0${t2} + 20 = 0`, 't = √4,0', 't = 2,0 s') + l(`${vy} = −10 × 2,0`, `v = 20 ${MS}`),
    pq: `Après avoir établi les équations, les sujets demandent toujours de s'en servir. Tout repose sur la traduction de la phrase.`,
    app: ['champ-uniforme', 'module_3d_cours', 'Cours : exploiter les équations'], av: ['equations-horaires'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'equation-trajectoire', ref: '8.3', palier: 2, min: 35, nom: `Établir l'équation de la trajectoire et justifier que le mouvement est plan`,
    cours: 'page 7, b et c, et page 9, b', ex: ['chute-angle', 'chute-angle-bis', 'trebuchet:questions f et g', 'javelot:question 1'],
    q: `Une balle est lancée du point O, à la vitesse ${v0}, avec un angle α. Écris ses équations horaires, puis établis l'équation de sa trajectoire. Pourquoi le mouvement est-il plan ?`,
    r: l(`x = (${v0} cos α) t`, `t = ${fr('x', v0 + ' cos α')}`) + `On remplace t dans ${n('y(t)')} :` + l(`y = −${demi} g ${fr(x2, `${v0}<sup>2</sup> cos<sup>2</sup> α`)} + x tan α`) + `La vitesse initiale et l'accélération n'ont pas de coordonnée sur l'axe z : ${n('z = 0')} à tout instant. Le mouvement reste dans le plan vertical qui contient la vitesse initiale.`,
    pq: `Les sujets le demandent, une fois les équations horaires établies. La méthode est toujours d'éliminer le temps.`,
    app: ['champ-uniforme', 'module_3c_cours', 'Cours : vitesse initiale quelconque'], av: ['equations-horaires'] },
  { id: 'exercice-trebuchet', palier: 2, min: 50, nom: `Traiter un exercice complet : le trébuchet`,
    cours: 'pages 6 à 9, II.3 et II.4', ex: ['trebuchet'],
    q: `Refais les questions c, e, f et i de l'{trebuchet} sans regarder ta première rédaction.`,
    r: `Compare avec la correction papier : les coordonnées de la vitesse, les équations horaires, l'élimination du temps, puis la vitesse à donner au projectile.`,
    pq: `Cet exercice réunit tout le mouvement dans le champ de pesanteur, dans l'ordre d'un sujet de bac.`,
    app: ['champ-uniforme', 'module_6', 'Exercices guidés pas à pas'], av: ['exploiter', 'equation-trajectoire'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'champ-condensateur', ref: '8.6', palier: 3, min: 15, nom: `Exploiter le champ d'un condensateur plan (relation donnée)`,
    cours: 'page 10, III.2.b', ex: ['deflexion:question a', 'van-de-graaff:questions a et b'],
    q: `Le champ dans un condensateur plan est ${n(`E = ${fr('U', 'L')}`)}, avec L la distance entre les plaques. Calcule-le pour une tension de 300 V et des plaques distantes de 2,0 cm. Comment augmenter ce champ ?`,
    r: l(`E = ${fr('300', '2,0 × ' + p10('−2'))}`, `E = 1,5 × ${p10('4')} V·m<sup>−1</sup>`) + `On peut augmenter la tension ou rapprocher les plaques.`,
    pq: `La relation est donnée par l'énoncé : il faut seulement savoir l'utiliser et convertir la distance.`,
    app: ['champ-uniforme', 'module_4a_cours', 'Cours : champ électrique et condensateur plan'], av: ['force-electrique'] },
  { id: 'particule', ref: '8.7', palier: 3, min: 50, nom: `Établir et exploiter le mouvement d'une particule chargée dans un champ électrique`,
    cours: 'pages 11 à 13, III.3', ex: ['placer-vecteurs', 'proton', 'plomb', 'deflexion:questions c à f'],
    q: `Une particule de charge q positive et de masse m entre en O avec une vitesse ${v0} horizontale, dans un champ ${E} vertical, vers le haut. On néglige son poids. Établis ses équations horaires. À quel mouvement cela ressemble-t-il ?`,
    r: l(`m ${a} = q ${E}`) + l(`${ax} = 0`, `${ay} = ${fr('q E', 'm')}`) + l(`${vx} = ${v0}`, `${vy} = ${fr('q E', 'm')} t`) + l(`x = ${v0} t`, `y = ${demi} ${fr('q E', 'm')} ${t2}`) + `C'est le même calcul que pour une balle lancée horizontalement, avec une autre accélération.`,
    pq: `La méthode est celle du champ de pesanteur, dans une situation plus rare. À garder pour quand la chute libre est acquise.`,
    app: ['champ-uniforme', 'module_4c_cours', 'Cours : équations du mouvement'], av: ['force-electrique', 'equations-horaires'] },
  { id: 'accelerateur', ref: '8.8', palier: 3, min: 30, nom: `Décrire un accélérateur linéaire et calculer la vitesse de sortie`,
    cours: 'pages 13 et 14, III.4', ex: ['proton:questions 2 à 4', 'van-de-graaff:questions d et e'],
    q: `Une particule de charge q et de masse m part sans vitesse et traverse un condensateur sous une tension U. De quoi dépend sa vitesse de sortie ? Donne son expression. Pourquoi utilise-t-on plusieurs condensateurs à la suite ?`,
    r: `Elle dépend de la tension, de la charge et de la masse, mais pas de la distance entre les plaques.` + l(`v = √${fr('2 q U', 'm')}`) + `Avec plusieurs condensateurs, la particule est accélérée à chaque passage : on atteint une grande vitesse avec des tensions plus faibles.`,
    pq: `C'est une application du mouvement d'une particule chargée, rare dans les sujets. Le chapitre 9 donne une méthode plus rapide.`,
    app: ['champ-uniforme', 'module_5_simulation', 'Animation : accélérateur linéaire'], av: ['particule', 'champ-condensateur'] },
  { id: 'vitesse-inconnue', palier: 3, min: 35, nom: `Trouver la vitesse de lancer à partir de la portée : le javelot`,
    cours: 'page 9, b', ex: ['javelot'],
    q: `Un objet lancé du sol à 45° retombe au sol à 40 m. Calcule sa vitesse initiale. Donnée : ${n('g = 10 ' + MS2)}.`,
    r: `Au point de chute, ${n('y = 0')} et ${n('x = 40 m')} :` + l(`0 = −${demi} g ${fr(x2, `${v0}<sup>2</sup> cos<sup>2</sup> α`)} + x tan α`, `${v0}<sup>2</sup> = ${fr('g x', '2 cos<sup>2</sup> α tan α')}`) + `Pour 45°, ${n('2 cos<sup>2</sup> α tan α = 1')} :` + l(`${v0} = √(10 × 40)`, `${v0} = 20 ${MS}`),
    pq: `L'inconnue est au dénominateur et au carré : il faut être à l'aise avec l'équation de la trajectoire.`,
    app: ['champ-uniforme', 'module_3_simulation', 'Simulateur : tir dans le champ de pesanteur'], av: ['equation-trajectoire', 'exploiter'] },
  { id: 'exercice-airbus', palier: 3, min: 40, nom: `Traiter un exercice long : l'Airbus A300 Zéro-G`,
    cours: 'pages 8 et 9, II.4', ex: ['airbus'],
    q: `Refais les questions 1 et 3 de l'{airbus} sans regarder ta première rédaction.`,
    r: `Compare avec la correction papier : les forces qui se compensent et l'accélération qui reste, puis la date trouvée avec la coordonnée verticale de la vitesse.`,
    pq: `L'objet n'est pas une balle mais un avion : il faut comprendre pourquoi on retrouve une chute libre.`,
    app: ['champ-uniforme', 'module_6', 'Exercices guidés pas à pas'], av: ['exploiter'] },
  { id: 'exercice-electron', palier: 3, min: 45, nom: `Traiter un exercice long : la masse de l'électron`,
    cours: 'pages 10 à 13, III', ex: ['electron'],
    q: `Refais les questions b et c de l'{electron} sans regarder ta première rédaction.`,
    r: `Compare avec la correction papier : l'accélération avec une charge négative, l'élimination du temps, puis le quotient de la charge par la masse.`,
    pq: `L'exercice réunit condensateur, particule chargée et trajectoire : il suppose que tout le reste est solide.`,
    app: ['champ-uniforme', 'module_4_simulation', 'Simulateur : déviation dans un condensateur'], av: ['particule', 'champ-condensateur', 'equation-trajectoire'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'etapes', 'force-electrique',
  'primitives', 'equations-horaires', 'exploiter',
  'equation-trajectoire',
  'particule'
];

PARCOURS.lancer({
  titre: 'Mouvement dans un champ uniforme', chapitre: 'Physique, Tle spé, chapitre 8', numero: 8,
  cle: 'champ-uniforme-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
