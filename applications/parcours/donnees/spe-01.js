/* ============================================================
   Parcours de travail, Tle spé, chapitre 1 : rappels de chimie
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille du chapitre 1 suivie par l'application rappels-chimie,
   mêmes numéros. Le numéro affiché est la place dans cette liste.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent, repère à la place du numéro]
   ------------------------------------------------------------ */
const EXERCICES = [
  ['tableaux', `Cinq tableaux d'avancement`],
  ['materiel', `Choisir le matériel`],
  ['saccharose', `Dilution d'une solution de saccharose`],
  ['fer-acide', `Fer et acide chlorhydrique`],
  ['cuivre', `Préparation du cuivre`],
  ['eau-oxygenee', `Décomposition de l'eau oxygénée`],
  ['combustion', `Combustion du fer`],
  ['ammoniac', `Solution commerciale d'ammoniac`],
  ['montgolfiere', `Magnésium et montgolfière`, '', 'Exercice supplémentaire']
];

/* Écritures répétées */
const M = 'mol·L<sup>−1</sup>', GL = 'g·L<sup>−1</sup>', GM = 'g·mol<sup>−1</sup>', cm = 'c<sub>m</sub>', Vm = 'V<sub>m</sub>', xm = 'x<sub>max</sub>';
const H2 = 'H<sub>2</sub>', O2 = 'O<sub>2</sub>', H2O = 'H<sub>2</sub>O';
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   Champs expliqués dans donnees/spe-10.js. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'masse-quantite', ref: '1.1', palier: 0, min: 20, nom: `Calculer une quantité de matière en fonction de la masse et de la masse molaire`,
    cours: 'page 1, I.1', ex: ['fer-acide:question 2', 'cuivre:question 2'],
    q: `Donne l'expression de la quantité de matière en fonction de la masse et de la masse molaire, avec les unités. Calcule la masse molaire de l'eau, puis la quantité de matière contenue dans 9,0 g d'eau. Données : ${n(`M(H) = 1,0 ${GM}`)} et ${n(`M(O) = 16,0 ${GM}`)}.`,
    r: l(`n = ${fr('m', 'M')}`) + `n en mol, m en g, M en ${GM}.` + l(`M(${H2O}) = 2 × 1,0 + 16,0`, `M(${H2O}) = 18,0 ${GM}`, `n = ${fr('9,0', '18,0')}`, 'n = 0,50 mol'),
    pq: `C'est la formule la plus utilisée de toute la chimie. Sans elle, on ne peut pas commencer un tableau d'avancement.`,
    app: ['rappels-chimie', 'module_2_cours', 'Cours : utiliser les formules'], av: [] },
  { id: 'concentration', ref: '1.5', palier: 0, min: 15, nom: `Connaître l'expression de la concentration en quantité de matière`,
    cours: 'page 2, I.3.b', ex: ['fer-acide:question 2', 'eau-oxygenee:question 2'],
    q: `Donne l'expression de la concentration en quantité de matière en fonction de la quantité de matière de soluté et du volume de solution. Calcule la quantité de matière de soluté dans 250 mL d'une solution à ${n('0,20 ' + M)}.`,
    r: l(`c = ${fr('n', 'V')}`) + `c en ${M}, n en mol, V en L.` + l('n = c × V', 'n = 0,20 × 0,250', 'n = 0,050 mol'),
    pq: `C'est une formule du cours. Elle sert dans presque tous les chapitres de chimie : dilution, titrage, pH, cinétique.`,
    app: ['rappels-chimie', 'module_2_cours', 'Cours : utiliser les formules'], av: [] },
  { id: 'masse-volumique', ref: '1.2', palier: 0, min: 15, nom: `Utiliser la masse volumique et la densité`,
    cours: 'page 1, I.2.a et b', ex: ['ammoniac'],
    q: `Donne l'expression de la masse volumique en fonction de la masse et du volume, puis celle de la densité d'un liquide. Calcule la masse de 100 mL d'éthanol, de densité 0,79.`,
    r: l(`ρ = ${fr('m', 'V')}`, `d = ${fr('ρ', 'ρ<sub>eau</sub>')}`) + 'La densité n\'a pas d\'unité.' + l('ρ = 0,79 × 1,0', 'ρ = 0,79 g·mL<sup>−1</sup>', 'm = ρ × V', 'm = 0,79 × 100', 'm = 79 g'),
    pq: `Ce sont deux définitions du cours. Dans un sujet, un volume de liquide pur passe toujours par la masse volumique.`,
    app: ['rappels-chimie', 'module_2_cours', 'Cours : utiliser les formules'], av: [] },
  { id: 'concentration-masse', ref: '1.3', palier: 0, min: 10, nom: `Utiliser la concentration en masse, sans la confondre avec la masse volumique`,
    cours: 'page 1, I.2.c', ex: ['ammoniac'],
    q: `On dissout 5,0 g de sel et on complète avec de l'eau jusqu'à 200 mL de solution. Calcule la concentration en masse. Quelle est la différence avec la masse volumique de la solution ?`,
    r: l(`${cm} = ${fr('m<sub>soluté</sub>', 'V<sub>solution</sub>')}`, `${cm} = ${fr('5,0', '0,200')}`, `${cm} = 25 ${GL}`) + `Dans la concentration en masse, on prend la masse du soluté seul. Dans la masse volumique, on prend la masse de toute la solution.`,
    pq: `C'est une définition du cours. La confondre avec la masse volumique fausse tout le reste du calcul.`,
    app: ['rappels-chimie', 'module_1_carte', 'Carte des grandeurs'], av: [] },
  { id: 'convertir', ref: '1.6', palier: 0, min: 15, nom: `Passer de la concentration en masse à la concentration en quantité de matière`,
    cours: 'page 2, I.3.c', ex: ['saccharose:question 3', 'ammoniac'],
    q: `Établis l'expression de la concentration en quantité de matière en fonction de la concentration en masse et de la masse molaire. Calcule-la pour une solution de glucose à ${n('9,0 ' + GL)}. Donnée : ${n(`M = 180 ${GM}`)}.`,
    r: l(`c = ${fr('n', 'V')} et n = ${fr('m', 'M')}`, `c = ${fr('m', 'M × V')}`, `c = ${fr(cm, 'M')}`, `c = ${fr('9,0', '180')}`, `c = 0,050 ${M}`),
    pq: `C'est une formule du cours, qui se retrouve en deux lignes. Les étiquettes donnent souvent une masse, et les réactions demandent des moles.`,
    app: ['rappels-chimie', 'module_2_cours', 'Cours : utiliser les formules'], av: ['masse-quantite', 'concentration', 'concentration-masse'] },
  { id: 'gaz', ref: '1.4', palier: 0, min: 10, nom: `Calculer une quantité de matière de gaz en fonction du volume et du volume molaire`,
    cours: 'page 2, I.3.a', ex: ['eau-oxygenee:question 3', 'montgolfiere:question 1'],
    q: `Donne l'expression de la quantité de matière d'un gaz en fonction de son volume et du volume molaire. Quel volume occupe 0,10 mol de dioxygène ? Donnée : ${n(`${Vm} = 24 L·mol<sup>−1</sup>`)}.`,
    r: l(`n = ${fr('V', Vm)}`, `V = n × ${Vm}`, 'V = 0,10 × 24', 'V = 2,4 L') + 'Cette relation ne vaut que pour un gaz.',
    pq: `C'est une formule du cours, courte à apprendre, à utiliser dès qu'une réaction produit un gaz.`,
    app: ['rappels-chimie', 'module_2_cours', 'Cours : utiliser les formules'], av: [] },
  { id: 'titre-massique', ref: '1.7', palier: 0, min: 25, nom: `Exploiter un pourcentage massique (titre massique)`,
    cours: 'page 3, I.4', ex: ['ammoniac'],
    q: `Que signifie « acide chlorhydrique à 37 % en masse » ? La densité de cette solution est 1,18. Calcule sa concentration en quantité de matière. Donnée : ${n(`M(HCl) = 36,5 ${GM}`)}.`,
    r: `100 g de solution contiennent 37 g de soluté HCl.<br>On raisonne sur 1,00 L de solution.` + l('m<sub>solution</sub> = 1,18 × 1 000 = 1 180 g', 'm<sub>HCl</sub> = 0,37 × 1 180 = 437 g', `n = ${fr('437', '36,5')} = 12 mol`, `c = 12 ${M}`),
    pq: `C'est une définition du cours. Ton cours renvoie directement à l'exercice de la feuille : la méthode est toujours la même.`,
    app: ['rappels-chimie', 'module_3_cours', 'Cours : titre massique'], av: ['masse-quantite', 'concentration', 'masse-volumique'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'dilution', ref: '1.8', palier: 1, min: 25, nom: `Calculer une dilution et choisir la verrerie`,
    cours: 'page 2, I.3.d', ex: ['materiel', 'saccharose:questions 1 et 2'],
    q: `Tu disposes d'une solution mère à ${n('2,0 × ' + p10('−2') + ' ' + M)}. Tu veux 100 mL d'une solution à ${n('2,0 × ' + p10('−3') + ' ' + M)}. Quel volume prélèves-tu ? Avec quelle verrerie ?`,
    r: `La quantité de matière de soluté ne change pas pendant la dilution.` + l('c<sub>mère</sub> × V<sub>mère</sub> = c<sub>fille</sub> × V<sub>fille</sub>', `V<sub>mère</sub> = ${fr(`2,0 × ${p10('−3')} × 100`, `2,0 × ${p10('−2')}`)}`, 'V<sub>mère</sub> = 10 mL') + 'Une pipette jaugée de 10,0 mL et une fiole jaugée de 100,0 mL.',
    pq: `C'est un geste de base, au laboratoire comme dans les calculs. Beaucoup de dosages commencent par une dilution.`,
    app: ['rappels-chimie', 'module_4_cours', 'Cours : dilution'], av: ['concentration'] },
  // 1.10 est de niveau 4 ; elle monte ici, car il faut une équation ajustée pour remplir un tableau d'avancement
  { id: 'equation', ref: '1.10', palier: 1, min: 15, nom: `Écrire et ajuster une équation de réaction`,
    cours: 'page 4, II.1 et II.2', ex: ['tableaux', 'eau-oxygenee:question 1', 'combustion:question 1'],
    q: `Écris et ajuste l'équation de la combustion du méthane CH<sub>4</sub> dans le dioxygène. Il se forme du dioxyde de carbone et de l'eau.`,
    r: l(`CH<sub>4</sub> + 2 ${O2} → CO<sub>2</sub> + 2 ${H2O}`) + `On ajuste d'abord C, puis H, et on finit par O : le dioxygène ne contient qu'un seul élément.`,
    pq: `Un tableau d'avancement construit sur une équation mal ajustée est entièrement faux.`,
    app: ['rappels-chimie', 'module_6_questions', 'Questions : tableau d\'avancement'], av: [] },
  { id: 'tableau', ref: '1.11', palier: 1, min: 40, nom: `Construire un tableau d'avancement, trouver le réactif limitant et l'état final`,
    cours: 'page 5, II.3', ex: ['tableaux', 'fer-acide:questions 3 et 4', 'cuivre:questions 3 et 4', 'combustion:question 2'],
    q: `On mélange 3,0 mol de dihydrogène et 2,0 mol de dioxygène. Il se forme de l'eau. Trouve le réactif limitant et la composition finale.`,
    r: l(`2 ${H2} + ${O2} → 2 ${H2O}`, `Si ${H2} est limitant :`, `3,0 − 2 ${xm} = 0`, `${xm} = 1,5 mol`, `Si ${O2} est limitant :`, `2,0 − ${xm} = 0`, `${xm} = 2,0 mol`) + `On garde la plus petite valeur : ${n(xm + ' = 1,5 mol')}. Le réactif limitant est ${H2}.` + l(`n(${H2}) = 0 mol`, `n(${O2}) = 2,0 − 1,5 = 0,5 mol`, `n(${H2O}) = 2 × 1,5 = 3,0 mol`),
    pq: `C'est la méthode de base de toute la chimie de l'année : titrages, équilibres, cinétique et synthèses s'appuient dessus.`,
    app: ['rappels-chimie', 'module_6_cours', 'Cours : tableau d\'avancement'], av: ['equation'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'bilan', palier: 2, min: 30, nom: `Calculer la masse ou le volume d'un produit formé`,
    cours: 'page 5, II.3, et pages 1 et 2 pour les formules', ex: ['cuivre:question 5', 'eau-oxygenee:questions 2 et 3', 'montgolfiere:question 1'],
    q: `On fait réagir 2,4 g de magnésium avec un excès d'acide : Mg + 2 H<sup>+</sup> → Mg<sup>2+</sup> + ${H2}. Calcule le volume de dihydrogène formé. Données : ${n(`M(Mg) = 24 ${GM}`)} et ${n(`${Vm} = 24 L·mol<sup>−1</sup>`)}.`,
    r: l(`n(Mg) = ${fr('2,4', '24')} = 0,10 mol`) + `L'acide est en excès : le magnésium est le réactif limitant.` + l(`${xm} = 0,10 mol`, `n(${H2}) = ${xm} = 0,10 mol`, `V(${H2}) = 0,10 × 24`, `V(${H2}) = 2,4 L`),
    pq: `Il faut enchaîner une formule, un tableau d'avancement, puis une autre formule : à travailler quand chaque étape est acquise.`,
    app: ['rappels-chimie', 'module_6_questions', 'Questions : tableau d\'avancement'], av: ['tableau', 'masse-quantite', 'gaz'] },
  { id: 'stoechiometrique', ref: '1.12', palier: 2, min: 15, nom: `Reconnaître et exploiter un mélange stœchiométrique`,
    cours: 'page 6, II.4', ex: ['combustion:question 3'],
    q: `Qu'est-ce qu'un mélange stœchiométrique ? Quelle quantité de dioxygène faut-il pour consommer exactement 0,40 mol d'aluminium : 4 Al + 3 ${O2} → 2 Al<sub>2</sub>O<sub>3</sub> ?`,
    r: `À l'état final, tous les réactifs sont entièrement consommés.` + l(`${fr('n(Al)', '4')} = ${fr(`n(${O2})`, '3')}`, `n(${O2}) = ${fr('3 × 0,40', '4')}`, `n(${O2}) = 0,30 mol`),
    pq: `C'est un cas particulier du tableau d'avancement. Il devient essentiel avec les titrages.`,
    app: ['rappels-chimie', 'module_6_cours', 'Cours : tableau d\'avancement'], av: ['tableau'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'ions', ref: '1.9', palier: 3, min: 20, nom: `Écrire une équation de dissolution et calculer la concentration de chaque ion`,
    cours: 'page 3, I.5, avec l\'application sur le sulfate de sodium', ex: [],
    q: `On dissout du chlorure de fer(III), FeCl<sub>3</sub>, à la concentration en soluté apporté ${n('1,0 × ' + p10('−2') + ' ' + M)}. Écris l'équation de dissolution, puis donne la concentration de chaque ion.`,
    r: l('FeCl<sub>3</sub>(s) → Fe<sup>3+</sup>(aq) + 3 Cl<sup>−</sup>(aq)', `[Fe<sup>3+</sup>] = 1,0 × ${p10('−2')} ${M}`, `[Cl<sup>−</sup>] = 3 × 1,0 × ${p10('−2')}`, `[Cl<sup>−</sup>] = 3,0 × ${p10('−2')} ${M}`),
    pq: `C'est rare dans les sujets. Tu en auras surtout besoin pour les calculs de conductivité du chapitre 3.`,
    app: ['rappels-chimie', 'module_5_questions', 'Questions : dissolution et concentration des ions'], av: ['concentration'] },
  { id: 'question-ouverte', palier: 3, min: 35, nom: `Traiter une question ouverte : gonfler une montgolfière au dihydrogène`,
    cours: 'tout le chapitre', ex: ['montgolfiere:question 2'],
    q: `Refais la question 2 de l'{montgolfiere} sans regarder ta première rédaction. Quelle grandeur dois-tu estimer toi-même ?`,
    r: `Il faut estimer le volume d'une montgolfière. Ensuite, on remonte les étapes : volume de gaz, quantité de dihydrogène, quantité de magnésium, masse de magnésium.<br>Compare ton ordre de grandeur avec celui de la correction papier.`,
    pq: `L'énoncé ne donne ni la méthode ni toutes les valeurs : à garder pour quand le reste est solide.`,
    app: null, av: ['bilan'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'masse-quantite', 'concentration', 'masse-volumique',
  'dilution', 'tableau',
  'bilan',
  'ions'
];

PARCOURS.lancer({
  titre: 'Rappels de chimie', chapitre: 'Chimie, Tle spé, chapitre 1', numero: 1,
  cle: 'rappels-chimie-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
