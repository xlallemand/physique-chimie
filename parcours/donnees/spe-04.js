/* ============================================================
   Parcours de travail, Tle spé, chapitre 4 : transformations acide-base
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille du chapitre 4 suivie par l'application transformations-acide-base
   (exercices 1 à 18, mêmes numéros). Le numéro affiché est la place dans cette liste.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   ------------------------------------------------------------ */
const EXERCICES = [
  ['definitions', `Évolution des notions d'acide et de base`],
  ['couples', `Couples acide/base`],
  ['couples-reaction', `Couples d'une réaction`],
  ['reconnaitre', `Reconnaître les couples acide-base`],
  ['aspirine', `Aspirine et engrais`],
  ['effervescent', `Comprimé effervescent`],
  ['fourmis', `Le venin des fourmis`],
  ['oseille', `Sel d'oseille et ammoniac`],
  ['pyridine', `La pyridine`],
  ['palmitique', `Acide dans l'huile`],
  ['tableaux', `Tableau de pH, avec et sans calculatrice`],
  ['digestion', `La digestion`],
  ['sang', `Le sang`],
  ['dilution', `pH après dilution`],
  ['soda', `Le soda`],
  ['sulfurique', `L'acide sulfurique`],
  ['iodhydrique', `L'acide iodhydrique`],
  ['maths', `Le « point maths »`]
];

/* Écritures répétées */
const H = 'H<sup>+</sup>', H3O = 'H<sub>3</sub>O<sup>+</sup>', HO = 'HO<sup>−</sup>', A = 'A<sup>−</sup>', eau = 'H<sub>2</sub>O', M = 'mol·L<sup>−1</sup>', c0 = 'c<sup>0</sup>';
const AcH = 'CH<sub>3</sub>COOH', Ac = 'CH<sub>3</sub>COO<sup>−</sup>', NH4 = 'NH<sub>4</sub><sup>+</sup>', NH3 = 'NH<sub>3</sub>';
const H2CO3 = 'H<sub>2</sub>CO<sub>3</sub>', HCO3 = 'HCO<sub>3</sub><sup>−</sup>', CO3 = 'CO<sub>3</sub><sup>2−</sup>';
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   Champs expliqués dans donnees/spe-10.js. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'bronsted', ref: '4.1', palier: 0, min: 25, nom: `Définir un acide, une base (Brönsted) et un couple acide-base`,
    cours: 'page 1, I.3', ex: ['definitions', 'couples', 'reconnaitre'],
    q: `Définis un acide et une base selon Brönsted. Écris la demi-équation d'un couple acide-base noté ${n('AH / ' + A)}. Pourquoi ${n('Fe<sup>3+</sup> / Fe<sup>2+</sup>')} n'est-il pas un couple acide-base ?`,
    r: `Un acide peut céder un ion ${H}. Une base peut capter un ion ${H}.` + l(`AH ⇄ ${A} + ${H}`) + `Entre Fe<sup>3+</sup> et Fe<sup>2+</sup>, c'est un électron qui est échangé, pas un ion ${H} : c'est un couple oxydant-réducteur.`,
    pq: `Ce sont les définitions de départ du chapitre. Tout le reste, et le chapitre 10, s'appuie dessus.`,
    app: ['transformations-acide-base', 'module_1a_cours', 'Cours : acide, base et couple'], av: [] },
  { id: 'couples-usuels', ref: '4.2', palier: 0, min: 20, nom: `Connaître les couples de l'eau, de l'acide carbonique, des acides carboxyliques et des amines`,
    cours: 'pages 3 et 4, III', ex: ['couples', 'aspirine', 'fourmis:question 1'],
    q: `Écris les deux couples de l'eau, celui de l'acide carbonique, celui de l'acide éthanoïque et celui de l'ammoniac, avec les noms.`,
    r: l(`${H3O} / ${eau}`, `${eau} / ${HO}`, `${H2CO3} / ${HCO3}`, `${AcH} / ${Ac}`, `${NH4} / ${NH3}`) + `Dans l'ordre : ion oxonium et eau, eau et ion hydroxyde, acide carbonique et ion hydrogénocarbonate, acide éthanoïque et ion éthanoate, ion ammonium et ammoniac.`,
    pq: `Ton cours le dit : ces couples sont à connaître. Les énoncés ne redonnent pas toujours ceux de l'eau.`,
    app: ['transformations-acide-base', 'module_1b_cours', 'Cours : les couples à connaître'], av: ['bronsted'] },
  { id: 'amphotere', ref: '4.3', palier: 0, min: 10, nom: `Reconnaître une espèce amphotère`,
    cours: 'page 3, III.1', ex: ['oseille:question 3'],
    q: `Qu'est-ce qu'une espèce amphotère ? Montre que l'ion hydrogénocarbonate ${HCO3} en est une.`,
    r: `C'est une espèce qui est à la fois l'acide d'un couple et la base d'un autre couple.` + l(`Base du couple ${H2CO3} / ${HCO3}`, `Acide du couple ${HCO3} / ${CO3}`),
    pq: `C'est une définition du cours, courte à apprendre, qui rapporte des points sans calcul.`,
    app: ['transformations-acide-base', 'module_1b_cours', 'Cours : les couples à connaître'], av: ['bronsted'] },
  { id: 'logarithme', palier: 0, min: 20, nom: `Utiliser le logarithme décimal et sa fonction réciproque`,
    cours: 'page 4, V.1.a, et page 5, V.1.b', ex: ['maths'],
    q: `Calcule sans calculatrice le logarithme décimal de ${n(p10('−3'))}. Résous ${n('log(x) = −2')}. À quoi est égal le logarithme d'un produit ?`,
    r: l(`log(${p10('−3')}) = −3`) + l('log(x) = −2', `x = ${p10('−2')}`, 'x = 0,01') + l('log(a × b) = log(a) + log(b)'),
    pq: `C'est l'outil de tous les calculs de pH, ici et au chapitre 10. Il revient aussi avec les niveaux sonores.`,
    app: ['transformations-acide-base', 'module_5a_cours', 'Cours : définition et courbe du logarithme'], av: [] },
  { id: 'ph', ref: '4.6', palier: 0, min: 25, nom: `Calculer un pH en fonction de la concentration en ions oxonium`,
    cours: 'page 5, V.2.a', ex: ['tableaux', 'digestion:question 1', 'dilution:question 1', 'soda:question 1'],
    q: `Donne l'expression du pH en fonction de la concentration en ions oxonium. Calcule le pH d'une solution où cette concentration vaut ${n('2,5 × ' + p10('−3') + ' ' + M)}.`,
    r: l(`pH = −log ${fr(`[${H3O}]`, c0)}`) + `${n(`${c0} = 1 ${M}`)} : c'est la concentration standard.` + l(`pH = −log(2,5 × ${p10('−3')})`, 'pH = 2,6'),
    pq: `C'est une formule du cours. Tu l'utiliseras dans tous les exercices sur les acides et les bases.`,
    app: ['transformations-acide-base', 'module_6a_cours', 'Cours : définition du pH'], av: ['logarithme'] },
  { id: 'ph-inverse', ref: '4.7', palier: 0, min: 20, nom: `Calculer la concentration en ions oxonium en fonction du pH`,
    cours: 'page 5, V.2.b et c', ex: ['tableaux', 'digestion:question 2', 'sang:question 1', 'soda:question 3.a'],
    q: `Retrouve l'expression de la concentration en ions oxonium en fonction du pH. Calcule-la pour un pH de 3,7.`,
    r: l(`pH = −log ${fr(`[${H3O}]`, c0)}`, `log ${fr(`[${H3O}]`, c0)} = −pH`, `[${H3O}] = ${c0} × 10<sup>−pH</sup>`, `[${H3O}] = ${p10('−3,7')}`, `[${H3O}] = 2,0 × ${p10('−4')} ${M}`),
    pq: `C'est l'autre sens de la formule du pH. Les sujets donnent souvent le pH mesuré, et c'est la concentration qui sert ensuite.`,
    app: ['transformations-acide-base', 'module_6b_cours', 'Cours : du pH à la concentration'], av: ['ph'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'reaction', ref: '4.4', palier: 1, min: 35, nom: `Écrire une réaction acide-base et identifier le transfert d'ion ${H}`,
    cours: 'page 4, IV', ex: ['couples-reaction', 'effervescent', 'fourmis:question 2', 'oseille:question 2'],
    q: `Écris la réaction entre l'acide éthanoïque et l'ammoniac. Quel est l'acide ? Quelle est la base ? Entre quels couples se fait l'échange ?`,
    r: l(`${AcH} ⇄ ${Ac} + ${H}`, `${NH3} + ${H} ⇄ ${NH4}`, `${AcH} + ${NH3} ⇄ ${Ac} + ${NH4}`) + `L'acide éthanoïque cède un ion ${H}, l'ammoniac le capte.<br>Couples : ${n(`${AcH} / ${Ac}`)} et ${n(`${NH4} / ${NH3}`)}.`,
    pq: `C'est le geste de base du chapitre. Il sert pour tous les titrages acide-base et pour le chapitre 10.`,
    app: ['transformations-acide-base', 'module_4_cours', 'Cours : réactions acide-base'], av: ['bronsted', 'couples-usuels'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'lewis', ref: '4.5', palier: 2, min: 40, nom: `Représenter un schéma de Lewis et justifier le caractère acide ou basique`,
    cours: 'pages 1 à 3, II', ex: ['pyridine', 'palmitique', 'iodhydrique:questions 1 à 3'],
    q: `Pourquoi l'ammoniac ${NH3} est-il une base ? Dans l'acide éthanoïque, quel atome d'hydrogène peut être cédé ? Justifie avec l'électronégativité.`,
    r: `L'atome d'azote porte un doublet non liant : il peut capter un ion ${H}.<br>L'hydrogène cédé est celui du groupe COOH. Il est lié à un oxygène, bien plus électronégatif que lui : la liaison O–H est polarisée et peut se rompre.<br>Les liaisons C–H ne sont presque pas polarisées : ces hydrogènes ne sont pas cédés.`,
    pq: `Les sujets le demandent, une fois les définitions acquises. C'est l'explication de ce que tu écris dans les réactions.`,
    app: ['transformations-acide-base', 'module_3b_cours', 'Cours : caractère acide ou basique'], av: ['bronsted'] },
  { id: 'exploiter-ph', palier: 2, min: 25, nom: `Exploiter un pH dans une situation concrète et conclure`,
    cours: 'page 5, V.2', ex: ['sang:questions 2 et 3', 'soda:questions 2 et 3'],
    q: `Un matériau est abîmé si la concentration en ions oxonium dépasse ${n('1,0 × ' + p10('−4') + ' ' + M)}. Une solution de pH 3,5 est-elle dangereuse pour lui ? Réponds de deux façons.`,
    r: `Avec les concentrations :` + l(`[${H3O}] = ${p10('−3,5')} = 3,2 × ${p10('−4')} ${M}`) + `C'est plus que la limite.<br>Avec les pH :` + l(`pH limite = −log(1,0 × ${p10('−4')}) = 4,0`) + `3,5 est plus petit que 4,0, donc la solution est plus acide que la limite.<br>Elle est dangereuse pour ce matériau.`,
    pq: `Il faut choisir le bon sens de la formule, puis se rappeler que le pH diminue quand la concentration augmente.`,
    app: ['transformations-acide-base', 'module_6_questions', 'Questions : définition du pH'], av: ['ph', 'ph-inverse'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'ph-dilution', ref: '4.8', palier: 3, min: 20, nom: `Prévoir l'effet d'une dilution sur le pH`,
    cours: 'page 5, V.2, plus la dilution du chapitre 1', ex: ['dilution:questions 2 et 3'],
    q: `Une solution d'acide chlorhydrique a un pH de 2,0. On la dilue 100 fois. Quel est son nouveau pH ? Le pH d'une solution acide augmente-t-il ou diminue-t-il quand on la dilue ?`,
    r: l(`[${H3O}] = ${p10('−2,0')} = 1,0 × ${p10('−2')} ${M}`, `[${H3O}]<sub>diluée</sub> = ${fr('1,0 × ' + p10('−2'), '100')}`, `[${H3O}]<sub>diluée</sub> = 1,0 × ${p10('−4')} ${M}`, 'pH = 4,0') + `Le pH augmente : la solution diluée est moins acide.`,
    pq: `C'est rare dans les sujets, et cela se retrouve avec la formule du pH et la dilution.`,
    app: ['transformations-acide-base', 'module_6c_cours', 'Cours : dilution et validité'], av: ['ph', 'ph-inverse'] },
  { id: 'deux-protons', palier: 3, min: 25, nom: `Calculer le pH d'un acide qui libère deux ions ${H}`,
    cours: 'page 4, IV.1, et page 5, V.2', ex: ['sulfurique'],
    q: `L'acide sulfurique H<sub>2</sub>SO<sub>4</sub> réagit totalement avec l'eau en formant des ions sulfate SO<sub>4</sub><sup>2−</sup>. Écris la réaction. Calcule le pH d'une solution à ${n('5,0 × ' + p10('−3') + ' ' + M)}.`,
    r: l(`H<sub>2</sub>SO<sub>4</sub> + 2 ${eau} → SO<sub>4</sub><sup>2−</sup> + 2 ${H3O}`, `[${H3O}] = 2 × 5,0 × ${p10('−3')}`, `[${H3O}] = 1,0 × ${p10('−2')} ${M}`, 'pH = 2,0'),
    pq: `C'est un piège classique : la concentration en ions oxonium n'est pas celle de l'acide. La situation est inhabituelle.`,
    app: ['transformations-acide-base', 'module_7', 'Exercices guidés pas à pas'], av: ['reaction', 'ph'] },
  { id: 'gaz-dissous', palier: 3, min: 25, nom: `Trouver le pH d'une solution obtenue en dissolvant un gaz`,
    cours: 'page 4, IV.1, et page 5, V.2', ex: ['iodhydrique:questions 4 et 5'],
    q: `On dissout 0,24 L de chlorure d'hydrogène gazeux HCl dans de l'eau pour obtenir 1,0 L de solution. La réaction avec l'eau est totale. Calcule le pH. Donnée : ${n('V<sub>m</sub> = 24 L·mol<sup>−1</sup>')}.`,
    r: l(`HCl + ${eau} → Cl<sup>−</sup> + ${H3O}`, `n = ${fr('0,24', '24')} = 1,0 × ${p10('−2')} mol`, `[${H3O}] = ${fr('1,0 × ' + p10('−2'), '1,0')}`, `[${H3O}] = 1,0 × ${p10('−2')} ${M}`, 'pH = 2,0'),
    pq: `Il faut enchaîner volume molaire, réaction totale et pH : à garder pour quand chaque étape est acquise.`,
    app: ['transformations-acide-base', 'module_7', 'Exercices guidés pas à pas'], av: ['reaction', 'ph'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'bronsted', 'couples-usuels', 'ph', 'ph-inverse',
  'reaction',
  'lewis', 'exploiter-ph',
  'ph-dilution'
];

PARCOURS.lancer({
  titre: 'Transformations acide-base', chapitre: 'Chimie, Tle spé, chapitre 4', numero: 4,
  cle: 'transformations-acide-base-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
