/* ============================================================
   Parcours de travail, Tle spé, chapitre 3 : méthodes physiques d'analyse
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille du chapitre 3 suivie par l'application analyse-physique
   (exercices 1 à 20, mêmes numéros). Le numéro affiché est la place dans cette liste.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   ------------------------------------------------------------ */
const EXERCICES = [
  ['phrases-uv', `Phrases à choisir : UV-visible`],
  ['complexe', `Couleur du complexe [Fe(SCN)]2+`, `Couleur du complexe [Fe(SCN)]<sup>2+</sup>`],
  ['vert', `Vert de bromocrésol`],
  ['phrases-ir', `Phrases à choisir : infrarouge`],
  ['hexanol', `Spectre de l'hexan-2-ol`],
  ['propanol', `Propan-1-ol : solution ou gaz`],
  ['espece-e', `Identifier l'espèce E`],
  ['geraniol', `Le géraniol`],
  ['bbt', `Concentration d'une solution de BBT`],
  ['propanone', `Spectre de la propanone`],
  ['mots', `Mots manquants et QCM : conductivité`],
  ['diiode', `Dosage d'une solution de diiode`],
  ['sulfate', `Conductivité d'une solution de sulfate de sodium`],
  ['iodure', `Iodure de potassium et chlorure de cuivre`],
  ['magnesium', `Solution de chlorure de magnésium`],
  ['vanille', `Le sucre vanillé`],
  ['dichromate', `Dichromate de potassium`],
  ['phosphore', `Le phosphore dans les eaux de rivière`],
  ['aosept', `Le chlorure de sodium de l'AOSEPT®`],
  ['serum', `Le sérum physiologique`]
];

/* Écritures répétées */
const M = 'mol·L<sup>−1</sup>', M3 = 'mol·m<sup>−3</sup>', CM = 'cm<sup>−1</sup>', SM = 'S·m<sup>−1</sup>', LAM = 'S·m<sup>2</sup>·mol<sup>−1</sup>', LM = 'L·mol<sup>−1</sup>';
const Na = 'Na<sup>+</sup>', Cl = 'Cl<sup>−</sup>';
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   Champs expliqués dans donnees/spe-10.js. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'beer', ref: '3.4', palier: 0, min: 20, nom: `Énoncer et utiliser la loi de Beer-Lambert et son domaine de validité`,
    cours: 'page 5, II.2', ex: ['phrases-uv:phrase d', 'bbt'],
    q: `Énonce la loi de Beer-Lambert et donne les unités. Quand n'est-elle plus valable ? Une solution a une absorbance de 0,50 et son coefficient de proportionnalité est ${n('2,0 × ' + p10('3') + ' ' + LM)} : calcule sa concentration.`,
    r: `L'absorbance est proportionnelle à la concentration de l'espèce colorée.` + l('A = k × c') + `A sans unité, c en ${M}, k en ${LM}.<br>Elle n'est plus valable si la concentration est trop grande.` + l(`c = ${fr('A', 'k')}`, `c = ${fr('0,50', '2,0 × ' + p10('3'))}`, `c = 2,5 × ${p10('−4')} ${M}`),
    pq: `C'est une loi du cours. Tous les dosages avec un spectrophotomètre s'appuient dessus.`,
    app: ['analyse-physique', 'module_3b_cours', 'Cours : loi de Beer-Lambert'], av: [] },
  { id: 'spectres', ref: '3.1', palier: 0, min: 15, nom: `Reconnaître un spectre UV-visible ou infrarouge`,
    cours: 'pages 1 et 2, I.2.b, et page 4, I.3', ex: ['phrases-uv:phrases a à c', 'phrases-ir', 'propanone:question 1'],
    q: `Quelles grandeurs lit-on sur les axes d'un spectre UV-visible ? Et d'un spectre infrarouge ? Donne l'expression du nombre d'onde en fonction de la longueur d'onde.`,
    r: `UV-visible : l'absorbance en fonction de la longueur d'onde (en nm). La courbe a un ou quelques maximums larges.<br>Infrarouge : la transmittance en fonction du nombre d'onde (en ${CM}). Les bandes pointent vers le bas.` + l(`σ = ${fr('1', 'λ')}`) + `σ en ${CM} si λ est en cm.`,
    pq: `C'est une connaissance du cours, courte à apprendre : il faut savoir quel spectre on a sous les yeux avant de l'exploiter.`,
    app: ['analyse-physique', 'module_1a_cours', 'Cours : principe et nombre d\'onde'], av: [] },
  { id: 'kohlrausch', ref: '3.5', palier: 0, min: 40, nom: `Énoncer et utiliser la loi de Kohlrausch et son domaine de validité`,
    cours: 'page 6, II.3', ex: ['mots', 'sulfate', 'iodure', 'magnesium'],
    q: `Énonce la loi de Kohlrausch avec les unités. Calcule la conductivité d'une solution de chlorure de sodium à ${n('2,0 × ' + p10('−3') + ' ' + M)}. Données : ${n(`λ(${Na}) = 5,0 × ${p10('−3')} ${LAM}`)} et ${n(`λ(${Cl}) = 7,6 × ${p10('−3')} ${LAM}`)}.`,
    r: `La conductivité est la somme, pour tous les ions, de la conductivité molaire ionique multipliée par la concentration.` + l('σ = λ<sub>1</sub> × [X<sub>1</sub>] + λ<sub>2</sub> × [X<sub>2</sub>] + …') + `σ en ${SM}, λ en ${LAM}, concentrations en ${M3}. Elle vaut pour des solutions peu concentrées.` + l(`[${Na}] = [${Cl}] = 2,0 ${M3}`, `σ = 5,0 × ${p10('−3')} × 2,0 + 7,6 × ${p10('−3')} × 2,0`, `σ = 2,5 × ${p10('−2')} ${SM}`),
    pq: `C'est une loi du cours. Elle sert aussi à expliquer les titrages conductimétriques.`,
    app: ['analyse-physique', 'module_3c_cours', 'Cours : conductivité et loi de Kohlrausch'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'infrarouge', ref: '3.2', palier: 1, min: 30, nom: `Identifier un groupe caractéristique avec un spectre infrarouge et une table`,
    cours: 'pages 2 et 3, I.2.c et d', ex: ['hexanol', 'espece-e', 'geraniol'],
    q: `Un spectre infrarouge montre une bande large et forte vers 3 300 ${CM} et aucune bande vers 1 700 ${CM}. L'espèce est-elle un alcool, une cétone ou un acide carboxylique ? Justifie.`,
    r: `La bande large et forte vers 3 300 ${CM} correspond à une liaison O–H.<br>Il n'y a pas de bande vers 1 700 ${CM}, donc pas de liaison C=O : ce n'est ni une cétone, ni un acide carboxylique.<br>C'est un alcool.`,
    pq: `C'est l'une des questions les plus fréquentes en chimie organique. La table est donnée : seule la méthode compte.`,
    app: ['analyse-physique', 'module_1_simulation', 'Atelier : spectres infrarouges'], av: ['spectres'] },
  { id: 'couleur', ref: '3.3', palier: 1, min: 25, nom: `Relier un spectre UV-visible à la couleur et choisir la longueur d'onde de travail`,
    cours: 'page 4, I.3', ex: ['phrases-uv:phrases e et f', 'complexe', 'vert', 'propanone:questions 2 et 3', 'diiode:question 1'],
    q: `Une solution absorbe surtout le bleu, avec un maximum à 450 nm. De quelle couleur est-elle ? À quelle longueur d'onde règles-tu le spectrophotomètre pour un dosage ? Pourquoi ?`,
    r: `Elle est jaune : une solution a la couleur complémentaire de celle qu'elle absorbe.<br>On règle l'appareil à 450 nm, le maximum d'absorption : les absorbances y sont les plus grandes, donc la mesure est la plus précise.`,
    pq: `C'est la première question de presque tous les dosages par spectrophotométrie.`,
    app: ['analyse-physique', 'module_2a_cours', 'Cours : couleur d\'une solution'], av: ['spectres'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'etalonnage', ref: '3.6', palier: 2, min: 45, nom: `Exploiter un dosage par étalonnage spectrophotométrique`,
    cours: 'page 5, II.1 et II.2, et page 6, II.4', ex: ['diiode:questions 2 et 3', 'dichromate', 'phosphore'],
    q: `Une droite d'étalonnage a pour équation ${n('A = 1,6 × ' + p10('3') + ' × c')}, avec c en ${M}. On dilue 10 fois une solution, puis on mesure ${n('A = 0,40')}. Quelle est la concentration de la solution de départ ?`,
    r: l(`c<sub>diluée</sub> = ${fr('0,40', '1,6 × ' + p10('3'))}`, `c<sub>diluée</sub> = 2,5 × ${p10('−4')} ${M}`, `c = 10 × 2,5 × ${p10('−4')}`, `c = 2,5 × ${p10('−3')} ${M}`),
    pq: `Les sujets le demandent souvent, mais il faut d'abord connaître la loi de Beer-Lambert et savoir choisir la longueur d'onde.`,
    app: ['analyse-physique', 'module_3_simulation', 'Simulateur : droite d\'étalonnage'], av: ['beer', 'couleur'] },
  { id: 'liaison-hydrogene', palier: 2, min: 15, nom: `Expliquer l'effet des liaisons hydrogène sur un spectre infrarouge`,
    cours: 'page 3, I.2.d', ex: ['propanol'],
    q: `Compare la bande de la liaison O–H d'un alcool à l'état gazeux et à l'état liquide. Explique la différence.`,
    r: `Gaz : bande fine et moyenne vers 3 600 ${CM}. Les molécules sont trop éloignées pour former des liaisons hydrogène.<br>Liquide : bande large et forte vers 3 300 ${CM}. Les molécules sont liées par des liaisons hydrogène.`,
    pq: `C'est un cas particulier de la lecture d'un spectre : utile, une fois que tu sais repérer les bandes habituelles.`,
    app: ['analyse-physique', 'module_1c_cours', 'Cours : liaison hydrogène'], av: ['infrarouge'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'etalonnage-conducti', ref: '3.7', palier: 3, min: 30, nom: `Exploiter un dosage par étalonnage conductimétrique`,
    cours: 'page 5, II.1, et page 6, II.3 et II.4', ex: ['mots:QCM, question e', 'serum'],
    q: `Pour des solutions de chlorure de sodium, une droite d'étalonnage a pour équation ${n('σ = 120 × c')}, avec σ en mS·${CM} et c en ${M}. Une solution diluée 10 fois a une conductivité de 1,8 mS·${CM}. Trouve la concentration de la solution de départ.`,
    r: l(`c<sub>diluée</sub> = ${fr('1,8', '120')}`, `c<sub>diluée</sub> = 1,5 × ${p10('−2')} ${M}`, `c = 10 × 1,5 × ${p10('−2')}`, `c = 0,15 ${M}`),
    pq: `La méthode est la même qu'en spectrophotométrie, mais les sujets l'utilisent très peu.`,
    app: ['analyse-physique', 'module_3a_cours', 'Cours : principe du dosage par étalonnage'], av: ['kohlrausch'] },
  { id: 'vanille', palier: 3, min: 35, nom: `Vérifier une étiquette : question complexe sur le sucre vanillé`,
    cours: 'page 5, II, plus les quantités de matière du chapitre 1', ex: ['vanille'],
    q: `Refais la question 1 de l'{vanille} sans regarder ta première rédaction. Par quelle grandeur faut-il commencer, même si l'énoncé ne la demande pas ?`,
    r: `Il faut commencer par la concentration en vanilline, à l'aide de la droite d'étalonnage. Ensuite viennent la quantité de matière dans la fiole, puis la masse.<br>Compare avec la correction papier.`,
    pq: `L'énoncé ne donne pas les étapes : à garder pour quand le dosage guidé est acquis.`,
    app: ['analyse-physique', 'module_4_cours', 'Cours : la concentration d\'abord'], av: ['etalonnage'] },
  { id: 'aosept', palier: 3, min: 45, nom: `Traiter un exercice long : le contrôle qualité d'un produit pour lentilles`,
    cours: 'page 5, II.1, et page 6, II.3 et II.4', ex: ['aosept'],
    q: `Refais les questions b, e et g de l'{aosept} sans regarder ta première rédaction.`,
    r: `Compare avec la correction papier : le rôle des ions dans la conductivité, la dilution à ne pas oublier, puis l'écart relatif et la conclusion.`,
    pq: `L'exercice enchaîne dilution, étalonnage, conversion et contrôle qualité : il suppose que tout le reste est solide.`,
    app: ['analyse-physique', 'module_4_questions', 'Problèmes'], av: ['etalonnage-conducti'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'beer', 'spectres', 'kohlrausch',
  'infrarouge', 'couleur',
  'etalonnage',
  'etalonnage-conducti'
];

PARCOURS.lancer({
  titre: `Méthodes physiques d'analyse`, chapitre: 'Chimie, Tle spé, chapitre 3', numero: 3,
  cle: 'analyse-physique-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
