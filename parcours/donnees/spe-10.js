/* ============================================================
   Parcours de travail, Tle spé, chapitre 10 : force des acides et des bases
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : un calcul par ligne ; fr : fraction

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille du chapitre 10 suivie par l'application force-acides-bases
   (exercices 1 à 18, mêmes numéros), dans l'ordre de la feuille.
   Le numéro affiché est la place dans cette liste : si un exercice est
   ajouté, retiré ou déplacé, il suffit de faire pareil ici.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   ------------------------------------------------------------ */
const PDF = { enonce: 'feuilles/spe-10-sujets.pdf', correction: 'feuilles/spe-10-sujets-correction.pdf' };
const EXERCICES = [
  ['dilution', 'pH après dilution'],
  ['hydroxyde', 'Concentration en ions hydroxyde'],
  ['soude', 'Solution d\'hydroxyde de sodium'],
  ['vitamine', 'Vitamine C'],
  ['ammoniac', 'Couple de l\'ammoniac'],
  ['ethanoique', 'Acide éthanoïque'],
  ['lactique', 'Espèce prédominante'],
  ['nitreux', 'Déterminer une constante d\'acidité'],
  ['estimer', 'Estimer la force d\'un acide'],
  ['deux-acides', 'Comparer la force de deux acides'],
  ['deux-bases', 'Comparer la force de deux bases'],
  ['glycolique', 'Acide fort ou faible'],
  ['alanine', 'Un acide aminé'],
  ['bbt', 'Zone de virage du BBT'],
  ['phosphorique', 'Acide phosphorique'],
  ['tampon', 'Tampon ammoniacal'],
  ['second-degre', 'Acide faible et équation du second degré'],
  ['conservateur', 'Conservateur alimentaire'],
  // hors feuille : deux sujets d'Exercices-TSpe4, donnés en PDF (parcours/feuilles/extraire.py les refait s'ils changent)
  ['piscine', 'Le pH d\'une piscine', '', 'Sujet type bac 1', PDF],
  ['effort', 'L\'effort musculaire', '', 'Sujet type bac 2', PDF]
];

/* Écritures répétées */
const Ka = 'K<sub>a</sub>', pKa = 'pK<sub>a</sub>', Ke = 'K<sub>e</sub>', xf = 'x<sub>f</sub>', xm = 'x<sub>max</sub>';
const H3O = 'H<sub>3</sub>O<sup>+</sup>', HO = 'HO<sup>−</sup>', A = 'A<sup>−</sup>', eau = 'H<sub>2</sub>O', M = 'mol·L<sup>−1</sup>';
const AcH = 'CH<sub>3</sub>COOH', Ac = 'CH<sub>3</sub>COO<sup>−</sup>', NH4 = 'NH<sub>4</sub><sup>+</sup>', NH3 = 'NH<sub>3</sub>';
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
  { id: 'fort-faible', ref: '10.1', palier: 0, min: 20, nom: 'Distinguer acide fort et acide faible, base forte et base faible ; connaître les exemples usuels',
    cours: 'page 1, I, et page 3, III.1', ex: ['soude:question 1', 'vitamine:question 1'],
    q: 'Quelle est la différence entre un acide fort et un acide faible ? Classe : acide chlorhydrique, acide éthanoïque, acide nitrique, soude, ammoniac. Écris la réaction avec l\'eau de l\'acide nitrique, puis celle de l\'acide éthanoïque.',
    r: 'La réaction d\'un acide fort avec l\'eau est totale. Celle d\'un acide faible est équilibrée.<br>Acides forts : acide chlorhydrique et acide nitrique. Acide faible : acide éthanoïque.<br>Base forte : soude. Base faible : ammoniac.' + l(`HNO<sub>3</sub> + ${eau} → NO<sub>3</sub><sup>−</sup> + ${H3O}`, `${AcH} + ${eau} ⇄ ${Ac} + ${H3O}`),
    pq: 'C\'est la définition de départ du chapitre. Elle décide de la flèche à écrire et de la méthode pour calculer un pH.',
    app: ['force-acides-bases', 'module_1a_cours', 'Cours : acides forts et bases fortes'], av: [] },
  { id: 'taux', ref: '10.2', palier: 0, min: 30, nom: 'Définir et calculer un taux d\'avancement final',
    cours: 'page 2, II', ex: ['vitamine:question 2', 'glycolique:questions c, d et e'],
    q: `Définis le taux d'avancement final. Calcule-le pour ${n('1,0 × ' + p10('−3') + ' mol')} d'acide dans 100 mL de solution de pH 3,0. Que peux-tu en conclure ?`,
    r: l(`τ = ${fr(xf, xm)}`, `${xf} = [${H3O}] × V`, `${xf} = ${p10('−3,0')} × 0,100`, `${xf} = 1,0 × ${p10('−4')} mol`, `${xm} = 1,0 × ${p10('−3')} mol`, 'τ = 0,10') + 'τ est inférieur à 1 : la réaction avec l\'eau n\'est pas totale, l\'acide est faible.',
    pq: 'C\'est une définition et une formule du cours. Elle permet de prouver qu\'une réaction est totale ou non.',
    app: ['force-acides-bases', 'module_1b_cours', 'Cours : équilibre chimique et taux d\'avancement'], av: ['fort-faible'] },
  { id: 'ka-pka', ref: '10.3', palier: 0, min: 20, nom: `Écrire la constante d'acidité ${Ka} et la relier au ${pKa}`,
    cours: 'page 3, III.2', ex: ['nitreux:questions 1, 2 et 3', 'deux-acides'],
    q: `Écris l'expression de la constante d'acidité du couple ${n('AH / ' + A)} en fonction des concentrations à l'équilibre. Calcule ensuite ${Ka} pour un couple de ${pKa} égal à 4,8.`,
    r: l(`AH + ${eau} ⇄ ${A} + ${H3O}`, `${Ka} = ${fr(`[${H3O}]<sub>éq</sub> × [${A}]<sub>éq</sub>`, '[AH]<sub>éq</sub>')}`, `${pKa} = −log ${Ka}`, `${Ka} = 10<sup>−pKa</sup>`, `${Ka} = ${p10('−4,8')}`, `${Ka} = 1,6 × ${p10('−5')}`),
    pq: 'Ce sont deux formules du cours. Les diagrammes et le calcul du pH d\'un acide faible s\'appuient dessus.',
    app: ['force-acides-bases', 'module_2a_cours', 'Cours : constante d\'acidité Ka et pKa'], av: ['fort-faible'] },
  { id: 'ke', ref: '10.4', palier: 0, min: 15, nom: `Utiliser le produit ionique de l'eau ${Ke}`,
    cours: 'page 4, III.3', ex: ['hydroxyde:questions 1 et 2'],
    q: `Donne l'expression du produit ionique de l'eau en fonction des concentrations, et sa valeur à 25 °C. Calcule la concentration en ions ${HO} d'une solution de pH 10,0.`,
    r: l(`${Ke} = [${H3O}]<sub>éq</sub> × [${HO}]<sub>éq</sub>`, `${Ke} = 1,0 × ${p10('−14')} à 25 °C`, `[${H3O}] = 1,0 × ${p10('−10')} ${M}`, `[${HO}] = ${fr(Ke, `[${H3O}]`)}`, `[${HO}] = 1,0 × ${p10('−4')} ${M}`),
    pq: 'C\'est une formule du cours. Sans elle, on ne peut pas calculer le pH d\'une solution basique.',
    app: ['force-acides-bases', 'module_2b_cours', 'Cours : produit ionique de l\'eau Ke'], av: [] },
  { id: 'tampon', ref: '10.11', palier: 0, min: 10, nom: 'Citer les propriétés d\'une solution tampon',
    cours: 'page 8, V.2', ex: ['tampon:questions 1.b et 1.c'],
    q: 'Qu\'est-ce qu\'une solution tampon ? Comment en obtenir une ? De quelle valeur son pH est-il proche ?',
    r: `Son pH varie peu quand on ajoute une petite quantité d'acide ou de base, ou quand on la dilue de façon modérée.<br>On mélange un acide faible et sa base conjuguée, à des concentrations voisines.<br>Son pH est proche du ${pKa} du couple.`,
    pq: 'C\'est une définition du cours, courte à apprendre, qui rapporte des points sans calcul.',
    app: ['force-acides-bases', 'module_3d_cours', 'Cours : indicateurs colorés, tampons, acides α-aminés'], av: ['fort-faible'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  // 10.9 est de niveau 4 ; il monte ici, car il faut ce calcul pour reconnaître un acide fort ou faible
  { id: 'ph-fort', ref: '10.9', palier: 1, min: 25, nom: 'Calculer le pH d\'un acide fort ou d\'une base forte',
    cours: 'page 6, IV.1', ex: ['dilution', 'hydroxyde:questions 3 et 4', 'soude:questions 2 et 3'],
    q: `Calcule le pH d'une solution d'acide chlorhydrique de concentration ${n('2,0 × ' + p10('−3') + ' ' + M)}, puis celui d'une solution de soude de même concentration.`,
    r: l(`Acide fort : [${H3O}] = c`, `pH = −log(2,0 × ${p10('−3')})`, 'pH = 2,7') + l(`Base forte : [${HO}] = c`, `[${H3O}] = ${fr(Ke, 'c')} = 5,0 × ${p10('−12')} ${M}`, 'pH = 11,3'),
    pq: 'C\'est un calcul de base. Il faut le réussir pour reconnaître ensuite un acide fort ou un acide faible.',
    app: ['force-acides-bases', 'module_4a_cours', 'Cours : pH d\'un acide fort ou d\'une base forte'], av: ['fort-faible', 'ke'] },
  { id: 'reconnaitre', palier: 1, min: 20, nom: 'Montrer par le pH qu\'un acide est fort ou faible',
    cours: 'page 2, exemples 1 et 2', ex: ['estimer', 'glycolique:questions a et b'],
    q: `Une solution d'acide de concentration ${n('1,0 × ' + p10('−2') + ' ' + M)} a un pH de 3,4. Cet acide est-il fort ou faible ? Justifie.`,
    r: l('S\'il était fort :', `[${H3O}] = c = 1,0 × ${p10('−2')} ${M}`, 'pH = 2,0') + 'Le pH mesuré est plus grand que 2,0 : il y a moins d\'ions ' + H3O + ' que si la réaction était totale. L\'acide est faible.',
    pq: 'C\'est la définition de départ, appliquée à une mesure. Le raisonnement est toujours le même : comparer avec une réaction totale.',
    app: ['force-acides-bases', 'module_1_questions', 'Questions : acides forts, équilibre chimique'], av: ['ph-fort', 'taux'] },
  { id: 'predominance', ref: '10.6', palier: 1, min: 35, nom: 'Tracer et utiliser un diagramme de prédominance',
    cours: 'page 4, III.4, et page 5', ex: ['ammoniac', 'ethanoique', 'lactique', 'nitreux:questions 4 et 5'],
    q: `Trace le diagramme de prédominance du couple ${n(NH4 + ' / ' + NH3)}, de ${pKa} égal à 9,2. Quelle espèce prédomine à pH 7,0 ? Et à pH 11 ?`,
    r: `Trace un axe de pH et place 9,2.<br>À gauche, pour un pH inférieur à 9,2, l'acide ${NH4} prédomine.<br>À droite, pour un pH supérieur à 9,2, la base ${NH3} prédomine.<br>À pH 7,0 : ${NH4}. À pH 11 : ${NH3}.`,
    pq: 'C\'est un geste de base : il sert à savoir quelle espèce est présente, avant même d\'écrire une réaction.',
    app: ['force-acides-bases', 'module_3b_cours', 'Cours : diagramme de prédominance'], av: ['ka-pka'] },
  { id: 'ph-pka', palier: 1, min: 20, nom: `Établir l'expression du pH en fonction du ${pKa} et des concentrations`,
    cours: 'page 4, justification du diagramme', ex: ['tampon:question 1.a'],
    q: `À partir de l'expression de la constante d'acidité, établis l'expression du pH en fonction du ${pKa} et des concentrations de l'acide et de sa base conjuguée. Que vaut le pH quand ces concentrations sont égales ?`,
    r: l(`${Ka} = ${fr(`[${H3O}] × [${A}]`, '[AH]')}`, `−log ${Ka} = −log [${H3O}] − log ${fr(`[${A}]`, '[AH]')}`, `${pKa} = pH − log ${fr(`[${A}]`, '[AH]')}`, `pH = ${pKa} + log ${fr(`[${A}]`, '[AH]')}`) + `Si les concentrations sont égales, log 1 = 0 et ${n('pH = ' + pKa)}.`,
    pq: 'Ton cours le dit : cette étape est à maîtriser parfaitement. Elle justifie les diagrammes et explique les solutions tampons.',
    app: ['force-acides-bases', 'module_3a_cours', 'Cours : relation entre pH et pKa'], av: ['ka-pka'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'mesurer-ka', ref: '10.8', palier: 2, min: 25, nom: `Déterminer un ${Ka} ou un ${pKa} à partir de mesures`,
    cours: 'page 3, III.2, et page 7, relations entre les concentrations', ex: ['glycolique:question f', 'phosphorique:question c'],
    q: `Une solution d'acide faible de concentration ${n('1,0 × ' + p10('−2') + ' ' + M)} a un pH de 3,4. Détermine le ${Ka} du couple, puis son ${pKa}.`,
    r: l(`[${H3O}] = ${p10('−3,4')} ${M}`, `[${H3O}] = 4,0 × ${p10('−4')} ${M}`, `[${A}] = [${H3O}]`, `[AH] = c − [${H3O}]`, `[AH] = 9,6 × ${p10('−3')} ${M}`, `${Ka} = ${fr(`[${H3O}]<sup>2</sup>`, `c − [${H3O}]`)}`, `${Ka} = 1,7 × ${p10('−5')}`, `${pKa} = 4,8`),
    pq: 'Les sujets le demandent, mais il faut d\'abord savoir écrire la constante d\'acidité et exploiter un pH.',
    app: ['force-acides-bases', 'module_2_questions', 'Questions : Ka, pKa, Ke'], av: ['ka-pka', 'taux'] },
  { id: 'distribution', ref: '10.7', palier: 2, min: 35, nom: 'Exploiter un diagramme de distribution',
    cours: 'page 5, III.5', ex: ['phosphorique:questions a à f'],
    q: `Comment lit-on le ${pKa} d'un couple sur un diagramme de distribution ? À un certain pH, on lit 20 % de base conjuguée. La concentration apportée en acide est ${n('0,10 ' + M)} : calcule la concentration de chaque espèce.`,
    r: `Le ${pKa} est le pH du point où les deux courbes se croisent : il y a alors 50 % de chaque espèce.` + l(`[${A}] = 0,20 × 0,10`, `[${A}] = 2,0 × ${p10('−2')} ${M}`, `[AH] = 0,80 × 0,10`, `[AH] = 8,0 × ${p10('−2')} ${M}`),
    pq: 'C\'est une lecture de graphique que les sujets demandent. Elle devient simple quand le diagramme de prédominance est acquis.',
    app: ['force-acides-bases', 'module_3c_cours', 'Cours : diagramme de distribution'], av: ['predominance'] },

  { id: 'sujet-piscine', palier: 2, min: 50, nom: 'Traiter un sujet type bac : le pH d\'une piscine',
    cours: 'pages 3 à 6, et page 8, V.1 et V.2', ex: ['piscine'],
    q: 'Refais les questions 5, 7, 9 et 11 du sujet « Le pH d\'une piscine » sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la lecture du ' + pKa + ' sur le diagramme, le calcul d\'une proportion, le pH d\'un acide fort, puis le rapport de deux concentrations à partir du pH.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: null, av: ['ke', 'tampon', 'ph-fort', 'ph-pka', 'distribution'] },
  { id: 'sujet-effort', palier: 2, min: 50, nom: 'Traiter un sujet type bac : l\'effort musculaire',
    cours: 'pages 2 à 6, et page 8, V.2 ; page 9, V.3, pour la partie 2', ex: ['effort'],
    q: 'Refais les questions 3, 4, 9 et 12 du sujet « L\'effort musculaire » sans regarder ta première rédaction.',
    r: 'Compare avec la correction : le taux d\'avancement final et sa conclusion, la constante d\'acidité calculée à partir du pH, puis le pH du sang avant et après l\'effort.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis. Sa partie 2, sur l\'alanine, est la plus difficile.',
    app: null, av: ['tampon', 'reconnaitre', 'ph-pka', 'mesurer-ka'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'comparer', ref: '10.5', palier: 3, min: 15, nom: 'Comparer la force de deux acides ou de deux bases',
    cours: 'page 3, III.2, échelle des forces', ex: ['deux-acides:question 2', 'deux-bases'],
    q: `Deux couples ont pour ${pKa} 3,2 et 9,2. Lequel contient l'acide le plus fort ? Lequel contient la base la plus forte ? Justifie.`,
    r: `L'acide le plus fort est celui du couple de ${pKa} 3,2 : plus le ${pKa} est petit, plus ${Ka} est grand et plus la réaction avec l'eau est avancée.<br>La base la plus forte est celle du couple de ${pKa} 9,2 : plus un acide est faible, plus sa base conjuguée est forte.`,
    pq: 'La question est courte et rien d\'autre dans le chapitre ne s\'appuie dessus : elle peut attendre.',
    app: ['force-acides-bases', 'module_2a_cours', 'Cours : constante d\'acidité Ka et pKa'], av: ['ka-pka'] },
  { id: 'indicateur', ref: '10.13', palier: 3, min: 25, nom: 'Exploiter un indicateur coloré comme couple acide-base',
    cours: 'page 8, V.1', ex: ['bbt'],
    q: `L'hélianthine a un ${pKa} de 3,4. Sa forme acide est rouge, sa forme basique est jaune. Quelle est sa couleur à pH 2,0 ? Et à pH 6,0 ? Que se passe-t-il entre les deux ?`,
    r: 'À pH 2,0, la forme acide est plus de 10 fois plus concentrée que l\'autre : la solution est rouge.<br>À pH 6,0, c\'est la forme basique : la solution est jaune.<br>Entre les deux, autour de 3,4, se trouve la zone de virage : les deux couleurs se mélangent.',
    pq: 'C\'est une application des diagrammes à un couple particulier : à garder pour quand les diagrammes sont acquis.',
    app: ['force-acides-bases', 'module_3d_cours', 'Cours : indicateurs colorés, tampons, acides α-aminés'], av: ['predominance', 'distribution'] },
  { id: 'amine', ref: '10.12', palier: 3, min: 25, nom: 'Trouver la forme d\'un acide α-aminé selon le pH',
    cours: 'page 9, V.3', ex: ['alanine'],
    q: `Un acide α-aminé a deux ${pKa} : 2,3 et 9,7. Quelles sont ses trois formes ? Donne le domaine de pH où chacune prédomine.`,
    r: l('pH < 2,3 :', '<sup>+</sup>H<sub>3</sub>N–CHR–COOH') + l('2,3 < pH < 9,7 :', '<sup>+</sup>H<sub>3</sub>N–CHR–COO<sup>−</sup>') + l('pH > 9,7 :', 'H<sub>2</sub>N–CHR–COO<sup>−</sup>'),
    pq: 'Il faut combiner deux diagrammes de prédominance : c\'est plus difficile, et rien d\'autre ne s\'appuie dessus.',
    app: ['force-acides-bases', 'module_3d_cours', 'Cours : indicateurs colorés, tampons, acides α-aminés'], av: ['predominance'] },
  { id: 'ph-faible', ref: '10.10', palier: 3, min: 40, nom: 'Calculer la composition finale et le pH d\'un acide faible (second degré)',
    cours: 'page 7, IV.2', ex: ['second-degre'],
    q: `Calcule le pH d'une solution d'acide éthanoïque de concentration ${n('1,0 × ' + p10('−3') + ' ' + M)}. Donnée : ${n(Ka + ' = 1,6 × ' + p10('−5'))}.`,
    r: l(`On note h = [${H3O}]`, `${Ka} = ${fr('h<sup>2</sup>', 'c − h')}`, `h<sup>2</sup> + ${Ka} × h − ${Ka} × c = 0`, `Δ = ${Ka}<sup>2</sup> + 4 × ${Ka} × c`, `Δ = 6,4 × ${p10('−8')}`, `h = ${fr(`−${Ka} + √Δ`, '2')}`, `h = 1,2 × ${p10('−4')} ${M}`, 'pH = 3,9') + 'L\'autre solution est négative : on ne la garde pas.',
    pq: 'C\'est le calcul le plus long du chapitre. Il réunit tableau d\'avancement, constante d\'acidité et second degré.',
    app: ['force-acides-bases', 'module_4b_cours', 'Cours : pH d\'un acide faible'], av: ['ka-pka', 'taux', 'mesurer-ka'] },
  { id: 'tampon-calcul', palier: 3, min: 30, nom: 'Calculer l\'effet d\'un ajout d\'acide sur une solution tampon',
    cours: 'page 8, V.2, et page 4, justification du diagramme', ex: ['tampon:question 2'],
    q: `Une solution tampon de 200 mL contient ${NH4} et ${NH3}, chacun à ${n('0,060 ' + M)} (${pKa} égal à 9,2). On ajoute ${n('1,0 × ' + p10('−3') + ' mol')} d'ions ${H3O}, sans changer le volume. Calcule le nouveau pH.`,
    r: l(`${NH3} + ${H3O} → ${NH4} + ${eau}`, `${fr('1,0 × ' + p10('−3'), '0,200')} = 5,0 × ${p10('−3')} ${M}`, `[${NH3}] = 0,060 − 0,005`, `[${NH3}] = 0,055 ${M}`, `[${NH4}] = 0,060 + 0,005`, `[${NH4}] = 0,065 ${M}`, `pH = 9,2 + log ${fr('0,055', '0,065')}`, 'pH = 9,1') + 'Le pH a varié de moins de 0,1.',
    pq: 'Connaître les propriétés suffit pour la plupart des questions. Le calcul enchaîne une réaction et deux formules.',
    app: ['force-acides-bases', 'module_3d_cours', 'Cours : indicateurs colorés, tampons, acides α-aminés'], av: ['tampon', 'ph-pka'] },
  { id: 'long-conservateur', palier: 3, min: 60, nom: 'Traiter un exercice long : le conservateur alimentaire',
    cours: 'tout le chapitre, plus la conductivité pour la question 4', ex: ['conservateur'],
    q: 'Refais les questions 2, 3.c et 3.d de l\'{conservateur} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la définition d\'un acide faible, l\'expression de la constante d\'acidité en fonction de l\'avancement final, puis la solution positive de l\'équation.',
    pq: 'Cet exercice réunit tout le chapitre et se termine par de la conductimétrie : il suppose que le reste est solide.',
    app: ['force-acides-bases', 'module_5', 'Exercices 1 à 18, guidés pas à pas'], av: ['ph-faible'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'fort-faible', 'ka-pka', 'ke',
  'reconnaitre', 'predominance',
  'mesurer-ka', 'distribution',
  'ph-faible'
];

PARCOURS.lancer({
  titre: 'Force des acides et des bases', chapitre: 'Chimie, Tle spé, chapitre 10', numero: 10,
  cle: 'force-acides-bases-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
