/* ============================================================
   Parcours de travail, Tle spé, chapitre 6 : dosage par titrage
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille du chapitre 6 suivie par l'application titrages
   (exercices 1 à 12, mêmes numéros). Le numéro affiché est la place dans cette liste.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   ------------------------------------------------------------ */
const EXERCICES = [
  ['mots', `Mots manquants et QCM`],
  ['lactique', `Acide lactique`],
  ['ethanoate', `Éthanoate de sodium`],
  ['thiosulfate', `Ions thiosulfate`],
  ['protocoles', `Extraits de protocoles`],
  ['graphiques', `Interpréter des graphiques`],
  ['ammoniac', `Déterminer une concentration`],
  ['ethylamine', `Titrage de l'éthylamine`],
  ['aspirine', `Aspirine 500 ou 1000 ?`],
  ['pente', `Interpréter un changement de pente`],
  ['courbe', `Exploiter une courbe`],
  ['precipitation', `Réaction de précipitation`]
];

/* Écritures répétées */
const H3O = 'H<sub>3</sub>O<sup>+</sup>', HO = 'HO<sup>−</sup>', eau = 'H<sub>2</sub>O', Na = 'Na<sup>+</sup>', Cl = 'Cl<sup>−</sup>', M = 'mol·L<sup>−1</sup>', GM = 'g·mol<sup>−1</sup>';
const AcH = 'CH<sub>3</sub>COOH', Ac = 'CH<sub>3</sub>COO<sup>−</sup>', Veq = 'V<sub>éq</sub>', nA = 'n<sub>A</sub>', nB = 'n<sub>B</sub>', LAM = 'mS·m<sup>2</sup>·mol<sup>−1</sup>';
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   Champs expliqués dans donnees/spe-10.js. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'equivalence', ref: '6.1', palier: 0, min: 10, nom: `Définir l'équivalence d'un titrage`,
    cours: 'page 1, I', ex: ['mots:question 1', 'protocoles:question b', 'ethylamine:question d'],
    q: `Définis l'équivalence d'un titrage. Qu'appelle-t-on volume équivalent ?`,
    r: `À l'équivalence, le réactif titré et le réactif titrant ont été introduits dans les proportions stœchiométriques : ils sont tous les deux entièrement consommés.<br>Le volume équivalent est le volume de solution titrante versé à l'équivalence.`,
    pq: `C'est la définition centrale du chapitre. Le calcul de la concentration part de cette phrase.`,
    app: ['titrages', 'module_1a_cours', 'Cours : principe du titrage et équivalence'], av: [] },
  { id: 'relation', ref: '6.4', palier: 0, min: 40, nom: `Écrire la relation à l'équivalence et en déduire une concentration`,
    cours: 'pages 1 et 2, I', ex: ['mots:QCM, question b', 'lactique:question d', 'ethanoate:question d', 'thiosulfate:question d', 'ammoniac:questions b et c'],
    q: `La réaction de titrage s'écrit a A + b B → produits. Écris la relation à l'équivalence entre les quantités de matière. On titre 20,0 mL d'acide chlorhydrique par de la soude à ${n('0,10 ' + M)}. Le volume équivalent est de 12,0 mL. Calcule la concentration de l'acide.`,
    r: l(`${fr(nA, 'a')} = ${fr(nB, 'b')}`) + `Ici, la réaction est ${n(`${H3O} + ${HO} → 2 ${eau}`)} : les coefficients valent 1.` + l(`c<sub>a</sub> × V<sub>a</sub> = c<sub>b</sub> × ${Veq}`, `c<sub>a</sub> = ${fr('0,10 × 12,0', '20,0')}`, `c<sub>a</sub> = 6,0 × ${p10('−2')} ${M}`),
    pq: `C'est la formule du chapitre, et l'une des plus demandées de toute l'année.`,
    app: ['titrages', 'module_1a_cours', 'Cours : principe du titrage et équivalence'], av: ['equivalence'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'schema', ref: '6.2', palier: 1, min: 20, nom: `Schématiser un titrage : repérer solution titrante, solution titrée et matériel`,
    cours: 'page 1, I, page 4, III.1, et page 6, IV.1', ex: ['lactique:questions a et b', 'ethanoate:questions a et b', 'thiosulfate:questions a et b', 'ethylamine:question a'],
    q: `Fais le schéma légendé d'un titrage pH-métrique. Où se trouve la solution titrante ? La solution titrée ? Avec quoi prélèves-tu la solution titrée ?`,
    r: `La solution titrante, de concentration connue, est dans la burette graduée.<br>La solution titrée, de concentration inconnue, est dans le bécher, avec l'agitateur magnétique et la sonde du pH-mètre.<br>On la prélève avec une pipette jaugée, car son volume doit être précis.`,
    pq: `C'est la première question de beaucoup de sujets. Se tromper de solution fausse tout le calcul.`,
    app: ['titrages', 'module_1_simulation', 'Atelier : schéma du titrage'], av: ['equivalence'] },
  { id: 'support', ref: '6.3', palier: 1, min: 30, nom: `Écrire l'équation de la réaction support du titrage`,
    cours: 'pages 1 et 2, I', ex: ['lactique:question c', 'ethanoate:question c', 'thiosulfate:question c', 'protocoles:question a', 'aspirine:question a'],
    q: `Écris l'équation de la réaction support du titrage de l'acide éthanoïque par la soude. Quelles qualités doit avoir une réaction de titrage ?`,
    r: l(`${AcH} + ${HO} → ${Ac} + ${eau}`) + `On n'écrit pas l'ion ${Na} : il ne réagit pas.<br>La réaction doit être totale et rapide.`,
    pq: `Sans cette équation, on ne connaît pas les coefficients de la relation à l'équivalence.`,
    app: ['titrages', 'module_1c_cours', 'Cours : écrire la réaction de titrage'], av: [] },
  { id: 'ph-metrique', ref: '6.6', palier: 1, min: 25, nom: `Repérer l'équivalence d'un titrage pH-métrique`,
    cours: 'pages 4 et 5, III', ex: ['graphiques', 'ammoniac:question a', 'ethylamine:question c'],
    q: `Donne deux méthodes pour trouver le volume équivalent d'un titrage pH-métrique. Comment reconnais-tu la courbe du titrage d'un acide par une base ?`,
    r: `Méthode des tangentes : on trace deux tangentes parallèles, de part et d'autre du saut de pH, puis la droite parallèle située à égale distance. Elle coupe la courbe à l'équivalence.<br>Méthode de la dérivée : le volume équivalent est celui de son extremum.<br>Si on titre un acide par une base, le pH augmente pendant le titrage.`,
    pq: `La méthode est courte et ne change jamais. Tu en as besoin pour calculer la concentration.`,
    app: ['titrages', 'module_2b_cours', 'Cours : titrage pH-métrique'], av: ['equivalence'] },
  { id: 'indicateur', ref: '6.10', palier: 1, min: 15, nom: `Choisir un indicateur coloré adapté`,
    cours: 'page 3, II.2, et page 4, application', ex: ['mots:QCM, question d', 'ethylamine:questions f et g'],
    q: `Pendant un titrage, le pH passe brusquement de 7,5 à 10,5 autour de l'équivalence. Choisis un indicateur : hélianthine (3,1 – 4,4), BBT (6,0 – 7,6) ou phénolphtaléine (8,2 – 10). Justifie.`,
    r: `La phénolphtaléine : sa zone de virage est entièrement dans le saut de pH.<br>Elle changera donc de couleur à l'équivalence, à une goutte près.`,
    pq: `Une seule règle à retenir, et la question revient souvent.`,
    app: ['titrages', 'module_2a_cours', 'Cours : titrage colorimétrique'], av: ['ph-metrique'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'conductimetrique', ref: '6.7', palier: 2, min: 20, nom: `Repérer l'équivalence d'un titrage conductimétrique`,
    cours: 'page 6, IV.1 et IV.2', ex: ['courbe:questions a à c', 'precipitation:questions a à c'],
    q: `Comment trouve-t-on le volume équivalent sur la courbe d'un titrage conductimétrique ? Pourquoi ajoute-t-on souvent beaucoup d'eau distillée dans le bécher ? Est-ce que cela change le volume équivalent ?`,
    r: `On trace les deux droites qui suivent le début et la fin de la courbe. Leur intersection donne le volume équivalent.<br>L'eau distillée évite que la dilution pendant le titrage déforme les droites.<br>Le volume équivalent ne change pas : la quantité de matière à titrer reste la même.`,
    pq: `Les sujets l'utilisent moins que le titrage pH-métrique, mais la lecture est encore plus simple.`,
    app: ['titrages', 'module_2c_cours', 'Cours : titrage conductimétrique'], av: ['equivalence'] },
  { id: 'changement-pente', ref: '6.8', palier: 2, min: 40, nom: `Justifier le changement de pente d'un titrage conductimétrique`,
    cours: 'pages 6 et 7, IV.3', ex: ['pente', 'courbe:question d', 'precipitation:question e'],
    q: `On titre de l'acide chlorhydrique par de la soude. Explique pourquoi la conductivité diminue avant l'équivalence, puis augmente après. Données, en ${LAM} : ${n(`λ(${H3O}) = 35`)} ; ${n(`λ(${HO}) = 20`)} ; ${n(`λ(${Na}) = 5,0`)} ; ${n(`λ(${Cl}) = 7,6`)}.`,
    r: `Avant l'équivalence : les ions ${H3O} sont consommés et remplacés par des ions ${Na}. L'ion ${Na} conduit beaucoup moins bien : la conductivité diminue. La quantité d'ions ${Cl} ne change pas.<br>Après l'équivalence : on ajoute des ions ${Na} et ${HO} qui ne réagissent plus : la conductivité augmente.`,
    pq: `L'explication est toujours construite de la même façon : quels ions disparaissent, lesquels apparaissent, avant puis après.`,
    app: ['titrages', 'module_2d_cours', 'Cours : interpréter le changement de pente'], av: ['conductimetrique'] },
  { id: 'remonter-masse', palier: 2, min: 30, nom: `Remonter du volume équivalent à une masse, sans oublier la dilution`,
    cours: 'page 1, I, et chapitre 1 pour les quantités de matière', ex: ['precipitation:questions c et d', 'aspirine:question b'],
    q: `On dissout un comprimé de vitamine C dans une fiole de 100,0 mL. On titre 10,0 mL de cette solution par de la soude à ${n('2,0 × ' + p10('−2') + ' ' + M)}, avec des coefficients égaux à 1. Le volume équivalent est de 14,2 mL. Calcule la masse de vitamine C du comprimé. Donnée : ${n('M = 176 ' + GM)}.`,
    r: l('Dans les 10,0 mL titrés :', `n = 2,0 × ${p10('−2')} × 14,2 × ${p10('−3')}`, `n = 2,84 × ${p10('−4')} mol`) + l('Dans la fiole de 100,0 mL, 10 fois plus :', `n = 2,84 × ${p10('−3')} mol`) + l(`m = 2,84 × ${p10('−3')} × 176`, 'm = 0,50 g'),
    pq: `Les sujets demandent rarement la concentration seule. L'erreur la plus fréquente est d'oublier qu'on n'a titré qu'une partie de la solution.`,
    app: ['titrages', 'module_3b_cours', 'Cours : la concentration d\'abord'], av: ['relation'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'composition', ref: '6.5', palier: 3, min: 20, nom: `Trouver la composition du système avant et après l'équivalence`,
    cours: 'page 2, démonstration avec le tableau d\'avancement', ex: ['mots:QCM, question a'],
    q: `Un bécher contient ${n('1,0 × ' + p10('−3') + ' mol')} d'ions ${H3O}. On verse ${n('4,0 × ' + p10('−4') + ' mol')} d'ions ${HO}. Est-on avant ou après l'équivalence ? Quel est le réactif limitant ? Que reste-t-il ?`,
    r: `On est avant l'équivalence. Le réactif limitant est le réactif titrant ${HO}.` + l(`n(${HO}) = 0 mol`, `n(${H3O}) = 1,0 × ${p10('−3')} − 4,0 × ${p10('−4')}`, `n(${H3O}) = 6,0 × ${p10('−4')} mol`),
    pq: `Les sujets le demandent très rarement, mais cela aide à comprendre ce qui se passe dans le bécher.`,
    app: ['titrages', 'module_2_simulation', 'Simulateur de titrages'], av: ['equivalence'] },
  { id: 'colorimetrique', ref: '6.9', palier: 3, min: 20, nom: `Exploiter un titrage colorimétrique : prévoir la couleur à l'équivalence`,
    cours: 'page 3, II.1 et II.2', ex: [],
    q: `On titre de l'eau oxygénée, incolore, par une solution violette de permanganate de potassium. Les produits sont incolores. Quelle est la couleur dans le bécher avant l'équivalence ? Et juste après ? Justifie.`,
    r: `Avant l'équivalence, le permanganate versé est tout de suite consommé : la solution reste incolore.<br>Juste après, il n'y a plus d'eau oxygénée : le permanganate versé ne réagit plus et la solution devient rose, un violet très clair.`,
    pq: `C'est rare dans les sujets. Il suffit de se demander quelle espèce colorée est présente avant et après.`,
    app: ['titrages', 'module_2_questions', 'Questions : repérer l\'équivalence'], av: ['equivalence'] },
  { id: 'solution-commerciale', ref: '6.11', palier: 3, min: 25, nom: `Calculer une concentration à partir d'un titre massique et d'une densité, préparer la solution`,
    cours: 'reprends le chapitre 1, page 3, I.4, et l\'exercice 8 de sa feuille', ex: [],
    q: `Une solution de soude a un titre massique de 30 % et une densité de 1,33. Calcule sa concentration. Quel volume faut-il prélever pour préparer 100 mL à ${n('1,0 ' + M)} ? Donnée : ${n('M(NaOH) = 40,0 ' + GM)}.`,
    r: `Dans 1,00 L de solution :` + l('m<sub>solution</sub> = 1 330 g', 'm<sub>NaOH</sub> = 0,30 × 1 330 = 399 g', `n = ${fr('399', '40,0')} = 10 mol`, `c = 10 ${M}`) + l(`V = ${fr('1,0 × 100', '10')}`, 'V = 10 mL'),
    pq: `C'est rare dans ce chapitre, et c'est une méthode du chapitre 1. À revoir avant les sujets sur les produits du commerce.`,
    app: ['titrages', 'module_3b_cours', 'Cours : la concentration d\'abord'], av: [] },
  { id: 'aspirine', palier: 3, min: 30, nom: `Conclure avec une incertitude : aspirine 500 ou 1000 ?`,
    cours: 'page 1, I ; la relation sur les incertitudes est donnée', ex: ['aspirine:questions c à e'],
    q: `Refais les questions c, d et e de l'{aspirine} sans regarder ta première rédaction.`,
    r: `Compare avec la correction papier : l'incertitude relative, l'incertitude-type sur la masse avec le bon nombre de chiffres, puis la conclusion.`,
    pq: `Il faut d'abord réussir tout le titrage. Les incertitudes viennent ensuite.`,
    app: ['titrages', 'module_3c_cours', 'Cours : incertitudes'], av: ['remonter-masse'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'equivalence', 'relation',
  'support', 'ph-metrique', 'indicateur',
  'changement-pente', 'remonter-masse',
  'colorimetrique'
];

PARCOURS.lancer({
  titre: 'Dosage par titrage', chapitre: 'Chimie, Tle spé, chapitre 6', numero: 6,
  cle: 'titrages-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
