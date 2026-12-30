/* ============================================================
   Parcours de travail, Tle spé, chapitre 9 : énergie, travail
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr, vec } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction ; vec : nom d'un vecteur

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille du chapitre 9 suivie par l'application energie-travail
   (exercices 1 à 9, mêmes numéros). Le numéro affiché est la place dans cette liste.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   ------------------------------------------------------------ */
const EXERCICES = [
  ['condensateur', `Particules dans un condensateur`],
  ['qcm', `Énergie mécanique (QCM)`],
  ['transferts', `Différents transferts énergétiques`],
  ['balle-haut', `Balle lancée vers le haut`],
  ['balle-freinee', `Balle freinée par l'air`],
  ['frottements', `Effets énergétiques des frottements`],
  ['rugby', `Ballon de rugby`],
  ['tremplin', `Tremplin de saut à ski`],
  ['aglae', `Un accélérateur au service de l'art`]
];

/* Écritures répétées */
const Ec = 'E<sub>c</sub>', Epp = 'E<sub>pp</sub>', Em = 'E<sub>m</sub>', W = x => `W<sub>AB</sub>(${vec(x)})`, demi = fr('1', '2'), v2 = 'v<sup>2</sup>';
const MS = 'm·s<sup>−1</sup>', MS2 = 'm·s<sup>−2</sup>';
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   Champs expliqués dans donnees/spe-10.js. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'cinetique', ref: '9.1', palier: 0, min: 10, nom: `Connaître l'expression de l'énergie cinétique en fonction de la masse et de la vitesse`,
    cours: 'page 1, I.2', ex: ['qcm:question 1', 'balle-freinee:question 1'],
    q: `Donne l'expression de l'énergie cinétique en fonction de la masse et de la vitesse, avec les unités. Calcule celle d'une voiture de 1 000 kg qui roule à ${n('72 km·h<sup>−1</sup>')}.`,
    r: l(`${Ec} = ${demi} m ${v2}`) + `${Ec} en J, m en kg, v en ${MS}.` + l(`v = ${fr('72', '3,6')} = 20 ${MS}`, `${Ec} = 0,5 × 1 000 × 20<sup>2</sup>`, `${Ec} = 2,0 × ${p10('5')} J`),
    pq: `C'est une formule du cours. Elle sert dans toutes les autres questions du chapitre.`,
    app: ['energie-travail', 'module_2a_cours', 'Cours : énergie cinétique'], av: [] },
  { id: 'mecanique', ref: '9.2', palier: 0, min: 15, nom: `Connaître l'expression de l'énergie potentielle de pesanteur en fonction de l'altitude, et celle de l'énergie mécanique`,
    cours: 'page 7, III.1', ex: ['qcm', 'balle-freinee:question 1'],
    q: `Donne l'expression de l'énergie potentielle de pesanteur en fonction de l'altitude, puis celle de l'énergie mécanique. Calcule-les pour une balle de 2,0 kg située à 5,0 m du sol, à la vitesse de ${n('3,0 ' + MS)}. Donnée : ${n('g = 10 ' + MS2)}.`,
    r: l(`${Epp} = m g z`, `${Em} = ${Ec} + ${Epp}`) + `z est l'altitude, sur un axe vertical vers le haut.` + l(`${Epp} = 2,0 × 10 × 5,0 = 100 J`, `${Ec} = 0,5 × 2,0 × 3,0<sup>2</sup> = 9,0 J`, `${Em} = 109 J`),
    pq: `Ce sont deux définitions du cours. On ne peut pas parler de conservation de l'énergie sans elles.`,
    app: ['energie-travail', 'module_3a_cours', 'Cours : énergie potentielle et énergie mécanique'], av: ['cinetique'] },
  { id: 'travail', ref: '9.3', palier: 0, min: 20, nom: `Calculer le travail d'une force constante`,
    cours: 'pages 1 et 2, I.3.a à d', ex: ['condensateur:question b'],
    q: `Donne l'expression du travail d'une force constante sur un déplacement de A à B. Calcule-le pour une force de 50 N, un déplacement de 20 m et un angle de 60° entre les deux.`,
    r: l(`${W('F')} = F × AB × cos α`) + `Le travail est en J, F en N, AB en m. α est l'angle entre la force et le déplacement.` + l(`${W('F')} = 50 × 20 × cos 60°`, `${W('F')} = 5,0 × ${p10('2')} J`),
    pq: `C'est une définition et une formule du cours. Les travaux du poids et de la force électrique en découlent.`,
    app: ['energie-travail', 'module_1a_cours', 'Cours : définition et formule'], av: [] },
  { id: 'travail-poids', ref: '9.4', palier: 0, min: 15, nom: `Calculer le travail du poids`,
    cours: 'pages 2 et 3, I.3.f', ex: ['balle-haut:question 1'],
    q: `Donne l'expression du travail du poids en fonction de la masse, de la pesanteur et de l'altitude. Quel est son signe quand l'objet monte ? Calcule-le pour un sac de 10 kg que l'on monte de 2,0 m. Donnée : ${n('g = 10 ' + MS2)}.`,
    r: l(`${W('P')} = m g h`) + `h est l'altitude descendue : elle est négative si l'objet monte. Le travail est alors négatif.` + l(`${W('P')} = 10 × 10 × (−2,0)`, `${W('P')} = −2,0 × ${p10('2')} J`),
    pq: `C'est une formule du cours. Le poids agit dans presque tous les exercices de mécanique.`,
    app: ['energie-travail', 'module_1c_cours', 'Cours : travail du poids'], av: ['travail'] },
  { id: 'theoreme', ref: '9.6', palier: 0, min: 15, nom: `Énoncer le théorème de l'énergie cinétique`,
    cours: 'page 1, I.1', ex: ['balle-haut', 'aglae:question 4.1'],
    q: `Énonce le théorème de l'énergie cinétique entre deux points A et B, en une phrase puis en une relation.`,
    r: `La variation d'énergie cinétique d'un solide entre A et B est égale à la somme des travaux des forces extérieures.` + l(`${Ec}(B) − ${Ec}(A) = Σ${W('F')}`) + `C'est toujours l'état final moins l'état initial.`,
    pq: `C'est le théorème du chapitre. L'énoncer correctement rapporte des points avant tout calcul.`,
    app: ['energie-travail', 'module_2b_cours', 'Cours : énoncé du théorème'], av: ['cinetique', 'travail'] },
  { id: 'travail-electrique', ref: '9.5', palier: 0, min: 20, nom: `Calculer le travail d'une force électrique en fonction de la charge et de la tension`,
    cours: 'page 3, I.3.g', ex: ['condensateur', 'aglae:question 4.1'],
    q: `Donne l'expression du travail de la force électrique entre les plaques d'un condensateur, en fonction de la charge et de la tension. Calcule-le pour un proton accéléré sous 1,0 kV. Donnée : ${n('e = 1,6 × ' + p10('−19') + ' C')}.`,
    r: l(`${W('F')} = q U`) + `q en C, U en V.` + l(`${W('F')} = 1,6 × ${p10('−19')} × 1,0 × ${p10('3')}`, `${W('F')} = 1,6 × ${p10('−16')} J`) + `Il est positif : la force accélère le proton.`,
    pq: `C'est une formule du cours. Avec elle, on calcule en deux lignes la vitesse de sortie d'un accélérateur.`,
    app: ['energie-travail', 'module_1d_cours', 'Cours : travail d\'une force électrique'], av: ['travail'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'signe-travail', palier: 1, min: 15, nom: `Dire si un travail est moteur, résistant ou nul`,
    cours: 'page 2, I.3.e, et page 4, I.3.h', ex: ['balle-freinee:question 3.a'],
    q: `Un skieur descend une piste avec des frottements. Le travail de chaque force est-il moteur, résistant ou nul ? Réponds pour le poids, la réaction perpendiculaire à la piste et les frottements.`,
    r: `Poids : moteur, car le skieur descend.<br>Réaction perpendiculaire à la piste : nul, car elle est perpendiculaire au déplacement.<br>Frottements : résistant, car ils sont opposés au déplacement.`,
    pq: `Une erreur de signe fausse tout le bilan d'énergie. Cette vérification se fait avant chaque calcul.`,
    app: ['energie-travail', 'module_1b_cours', 'Cours : travail moteur, résistant ou nul'], av: ['travail'] },
  { id: 'transferts', palier: 1, min: 15, nom: `Décrire les transferts d'énergie pendant un mouvement`,
    cours: 'page 7, III.1, lancer de balle', ex: ['transferts', 'rugby:affirmations 6 et 8'],
    q: `On lance une balle vers le haut, sans frottements. Décris le transfert d'énergie pendant la montée, puis pendant la descente. Que fait l'énergie mécanique ?`,
    r: `Montée : l'énergie cinétique diminue et se transforme en énergie potentielle de pesanteur.<br>Descente : l'énergie potentielle de pesanteur se transforme en énergie cinétique.<br>L'énergie mécanique reste constante.`,
    pq: `Comprendre quelle énergie augmente et laquelle diminue permet ensuite d'écrire la bonne équation.`,
    app: ['energie-travail', 'module_3_simulation', 'Simulateur : énergies d\'un skieur et d\'une balle'], av: ['mecanique'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'conservation', ref: '9.8', palier: 2, min: 30, nom: `Exploiter la conservation de l'énergie mécanique`,
    cours: 'page 7, III.1, et page 8, III.3', ex: ['transferts', 'tremplin:question 1'],
    q: `Quand l'énergie mécanique se conserve-t-elle ? On lâche une balle d'une hauteur de 5,0 m, sans frottements. Calcule sa vitesse au sol. Donnée : ${n('g = 10 ' + MS2)}.`,
    r: `Elle se conserve s'il n'y a pas de perte d'énergie par frottements.` + l(`${Em}(départ) = ${Em}(sol)`, `m g h = ${demi} m ${v2}`, 'v = √(2 g h)', 'v = √(2 × 10 × 5,0)', `v = 10 ${MS}`) + `La masse se simplifie.`,
    pq: `Les sujets l'utilisent souvent à la place des équations horaires : c'est plus rapide. Il faut d'abord connaître les trois énergies.`,
    app: ['energie-travail', 'module_3b_cours', 'Cours : conservation de l\'énergie mécanique'], av: ['mecanique', 'transferts'] },
  { id: 'non-conservation', ref: '9.9', palier: 2, min: 45, nom: `Exploiter la non-conservation de l'énergie mécanique (frottements), lire les courbes d'énergie`,
    cours: 'page 8, III.2', ex: ['balle-freinee', 'frottements', 'rugby', 'tremplin:question 2'],
    q: `L'énergie mécanique d'une luge passe de 50 J à 38 J pendant une descente de 6,0 m le long de la pente. Quelle énergie a été dissipée ? Quelle est la valeur de la force de frottement, supposée constante ?`,
    r: l(`Δ${Em} = 38 − 50 = −12 J`) + `12 J ont été dissipés par les frottements. Cette variation est égale au travail de la force de frottement :` + l('−f × AB = −12', `f = ${fr('12', '6,0')}`, 'f = 2,0 N'),
    pq: `Les sujets donnent souvent des courbes d'énergie à commenter. Il faut d'abord comprendre le cas sans frottements.`,
    app: ['energie-travail', 'module_3c_cours', 'Cours : frottements et énergie perdue'], av: ['conservation', 'signe-travail'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'exploiter-theoreme', ref: '9.7', palier: 3, min: 40, nom: `Exploiter le théorème de l'énergie cinétique (vitesse, distance, force)`,
    cours: 'pages 4 et 5, II.1 et II.2', ex: ['balle-haut', 'aglae:question 4.2'],
    q: `Un palet de 0,50 kg est lancé à ${n('4,0 ' + MS)} sur une glace horizontale. Les frottements valent 1,0 N. Quelle distance parcourt-il avant de s'arrêter ?`,
    r: `Le poids et la réaction de la glace sont perpendiculaires au déplacement : leur travail est nul.` + l(`0 − ${demi} m ${v2} = −f × d`, `d = ${fr(`m ${v2}`, '2 f')}`, `d = ${fr('0,50 × 4,0<sup>2</sup>', '2 × 1,0')}`, 'd = 4,0 m'),
    pq: `Dans un champ de pesanteur, la conservation de l'énergie mécanique suffit le plus souvent. Le théorème sert surtout quand il y a des frottements ou une force électrique.`,
    app: ['energie-travail', 'module_2c_cours', 'Cours : utilisation dans le champ de pesanteur'], av: ['theoreme', 'signe-travail'] },
  { id: 'accelerateur', palier: 3, min: 25, nom: `Trouver la vitesse de sortie d'un accélérateur avec l'énergie`,
    cours: 'page 6, II.3', ex: ['aglae:questions 1 à 4'],
    q: `Une particule de charge q et de masse m part sans vitesse et traverse un condensateur sous une tension U. Établis l'expression de sa vitesse de sortie avec le théorème de l'énergie cinétique. Pourquoi peut-on négliger le poids ?`,
    r: l(`${demi} m ${v2} − 0 = q U`, `v = √${fr('2 q U', 'm')}`) + `Le poids d'une particule est des milliards de fois plus petit que la force électrique.`,
    pq: `C'est une application à une situation plus rare. Compare avec la méthode du chapitre 8 : on trouve le même résultat en deux lignes.`,
    app: ['energie-travail', 'module_2d_cours', 'Cours : accélérateur linéaire'], av: ['travail-electrique', 'exploiter-theoreme'] },
  { id: 'sujet-aglae', palier: 3, min: 60, nom: `Traiter un sujet adapté du bac : un accélérateur au service de l'art`,
    cours: 'tout le chapitre, plus le chapitre 8, pages 13 et 14', ex: ['aglae'],
    q: `Refais les questions 2, 4.1 et 6 de l'{aglae} sans regarder ta première rédaction.`,
    r: `Compare avec la correction papier : la comparaison du poids et de la force électrique, la conversion entre joule et électronvolt, puis l'estimation du nombre de protons.`,
    pq: `Le sujet mélange énergie, deuxième loi de Newton et documents à lire : il suppose que les chapitres 8 et 9 sont solides.`,
    app: ['energie-travail', 'module_4', 'Exercices guidés pas à pas'], av: ['accelerateur'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'mecanique', 'travail', 'theoreme',
  'signe-travail', 'transferts',
  'conservation', 'non-conservation',
  'exploiter-theoreme'
];

PARCOURS.lancer({
  titre: 'Énergie, travail', chapitre: 'Physique, Tle spé, chapitre 9', numero: 9,
  cle: 'energie-travail-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
