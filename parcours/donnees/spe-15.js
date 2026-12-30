/* ============================================================
   Parcours de travail, Tle spé, chapitre 15 : cinétique chimique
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
  ['reconnaitre', 'Réactions lentes et rapides – Reconnaître'],
  ['capteur', 'Réactions lentes et rapides – Choisir un capteur'],
  ['absorbance', 'Suivi par une mesure physique – Absorbance'],
  ['conductivite', 'Suivi par une mesure physique – Conductivité'],
  ['quotidien', 'Facteurs cinétiques – Au quotidien'],
  ['experiences', 'Facteurs cinétiques – Exploiter des expériences'],
  ['chocs', 'Interprétation microscopique – Chocs efficaces'],
  ['deux-courbes', 'Interprétation microscopique – Lire deux courbes'],
  ['types-catalyse', 'Catalyse – Définition et types'],
  ['protocole', 'Catalyse – Dans un protocole'],
  ['demi-lecture', 'Temps de demi-réaction – Définition et lecture'],
  ['demi-exces', 'Temps de demi-réaction – Réactif en excès'],
  ['apparition', 'Vitesse volumique d\'apparition – Calculs simples'],
  ['apparition-tangente', 'Vitesse volumique d\'apparition – Avec une tangente'],
  ['signe-moins', 'Vitesse volumique de disparition – Le signe moins'],
  ['disparition-tangente', 'Vitesse volumique de disparition – Avec une tangente'],
  ['vitesse-concentration', 'Loi de vitesse d\'ordre 1 – Vitesse et concentration'],
  ['oui-non', 'Loi de vitesse d\'ordre 1 – Oui ou non ?'],
  ['equation-diff', 'Ordre 1 : loi exponentielle – Équation différentielle'],
  ['droite-ln', 'Ordre 1 : loi exponentielle – Droite de ln', 'Droite avec le logarithme'],
  ['ananas', 'Mécanisme réactionnel – Équation, intermédiaires, catalyseur'],
  ['ozone', 'Mécanisme réactionnel – Destruction de l\'ozone'],
  ['deux-actes', 'Flèches courbes – Deux actes élémentaires'],
  ['ether', 'Flèches courbes – Le diméthyléther'],
  ['javel', 'Un colorant dans l\'eau de Javel'],
  ['tertiobutyle', 'L\'hydrolyse du chlorure de tertiobutyle'],
  ['eau-oxygenee', 'La décomposition de l\'eau oxygénée'],
  ['aspirine', 'La conservation de l\'aspirine']
];

/* Écritures répétées */
const demi = 't<sub>1/2</sub>', M = 'mol·L<sup>−1</sup>', R0 = '[R]<sub>0</sub>', ekt = 'e<sup>−k×t</sup>';
const vd = 'v<sub>disp</sub>', va = 'v<sub>app</sub>';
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
  { id: 'facteurs', ref: '15.2', palier: 0, min: 15, nom: 'Citer et identifier les facteurs cinétiques',
    cours: 'page 3, II.1', ex: ['quotidien'],
    q: 'Qu\'est-ce qu\'un facteur cinétique ? Cites-en trois. Comment chacun des deux premiers agit-il sur la durée d\'une réaction ?',
    r: 'C\'est une grandeur qui modifie la vitesse d\'une réaction.<br>Les trois facteurs du cours : la température, la concentration initiale des réactifs et le solvant.<br>Plus la température est élevée, plus la réaction est rapide.<br>Plus les concentrations des réactifs sont élevées, plus la réaction est rapide.',
    pq: 'C\'est une définition du cours. Elle rapporte des points sans aucun calcul.',
    app: ['cinetique-chimique', 'module_1b_cours', 'Cours : facteurs cinétiques'], av: [] },
  { id: 'catalyseur', ref: '15.3', palier: 0, min: 20, nom: 'Définir et reconnaître un catalyseur',
    cours: 'page 4, II.3', ex: ['types-catalyse', 'protocole'],
    q: 'Définis un catalyseur. Change-t-il l\'état final ? Quels sont les trois types de catalyse ? Comment repérer un catalyseur dans un protocole ?',
    r: 'C\'est une espèce qui accélère la réaction sans figurer dans son équation.<br>Il ne change pas l\'état final.<br>Catalyse homogène : une seule phase. Hétérogène : plusieurs phases. Enzymatique : le catalyseur est une enzyme.<br>Dans un protocole, il est introduit en petite quantité et il n\'est ni réactif ni produit dans l\'équation.',
    pq: 'C\'est une définition du cours, demandée aussi dans les sujets de synthèse organique.',
    app: ['cinetique-chimique', 'module_1d_cours', 'Cours : catalyse'], av: [] },
  { id: 'demi-reaction', ref: '15.5', palier: 0, min: 25, nom: 'Définir et déterminer un temps de demi-réaction',
    cours: 'page 5, III.1', ex: ['demi-lecture', 'demi-exces'],
    q: 'Définis le temps de demi-réaction. La concentration d\'un réactif passe de 12 à 2 mmol·L<sup>−1</sup>, puis ne varie plus. Quelle concentration faut-il chercher sur la courbe pour lire le temps de demi-réaction ?',
    r: 'C\'est la durée au bout de laquelle l\'avancement est égal à la moitié de l\'avancement final.' + l('Quantité consommée à la fin : 12 − 2 = 10 mmol·L<sup>−1</sup>', 'À la moitié : 5 mmol·L<sup>−1</sup> consommées', 'Il reste : 12 − 5 = 7 mmol·L<sup>−1</sup>'),
    pq: 'C\'est une définition du cours, avec une lecture de graphique qui revient très souvent.',
    app: ['cinetique-chimique', 'module_2a_cours', 'Cours : temps de demi-réaction'], av: [] },
  { id: 'vitesses', ref: '15.6', palier: 0, min: 20, nom: 'Définir les vitesses volumiques d\'apparition et de disparition',
    cours: 'page 6, III.2.a', ex: ['apparition:question 1', 'signe-moins:question 1'],
    q: 'Donne l\'expression de la vitesse volumique d\'apparition d\'un produit P et de la vitesse volumique de disparition d\'un réactif R en fonction de leurs concentrations, avec les unités. Pourquoi y a-t-il un signe moins dans l\'une des deux ?',
    r: l(`${va}(P) = ${fr('d[P]', 'dt')}`, `${vd}(R) = −${fr('d[R]', 'dt')}`) + `Si t est en secondes, les vitesses sont en ${n('mol·L<sup>−1</sup>·s<sup>−1</sup>')}.<br>La concentration du réactif diminue : sa dérivée est négative. Le signe moins donne une vitesse positive.`,
    pq: 'Ce sont deux définitions du cours. La loi de vitesse d\'ordre 1 s\'appuie dessus.',
    app: ['cinetique-chimique', 'module_2b_cours', 'Cours : vitesses volumiques'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'comparer-experiences', palier: 1, min: 15, nom: 'Montrer l\'effet d\'un facteur cinétique à partir d\'expériences',
    cours: 'page 3, II.1', ex: ['experiences'],
    q: 'Tu veux montrer l\'effet de la température sur la durée d\'une réaction. Quelles expériences faut-il comparer ? Pourquoi ne peut-on pas conclure si la concentration change aussi ?',
    r: 'Il faut comparer deux expériences où seule la température change.<br>Si deux grandeurs changent en même temps, on ne sait pas laquelle est responsable de la différence de durée.',
    pq: 'La méthode est toujours la même : ne faire varier qu\'un seul facteur à la fois.',
    app: ['cinetique-chimique', 'module_1_questions', 'Questions : facteurs cinétiques et catalyse'], av: ['facteurs'] },
  { id: 'fleches', ref: '15.11', palier: 1, min: 35, nom: 'Représenter les flèches courbes d\'un acte élémentaire',
    cours: 'page 9, IV.3 et IV.4, et page 10', ex: ['deux-actes', 'ether:questions 1 et 2'],
    q: 'Que représente une flèche courbe ? D\'où part-elle, où arrive-t-elle ? Dans l\'acte où l\'ammoniac NH<sub>3</sub> fixe un ion H<sup>+</sup>, décris la flèche à dessiner.',
    r: 'Elle représente le mouvement d\'un doublet d\'électrons.<br>Elle part d\'un site donneur (doublet non liant, liaison multiple ou liaison polarisée) et arrive sur un site accepteur (atome qui porte une charge positive, entière ou partielle).<br>Ici, elle part du doublet non liant de l\'azote et arrive sur l\'ion H<sup>+</sup>.',
    pq: 'La méthode ne change jamais : repérer les liaisons formées et rompues, puis faire partir la flèche d\'un doublet.',
    app: ['cinetique-chimique', 'module_4_simulation', 'Atelier : dessiner les flèches courbes'], av: [] },

  /* ---------- Réussir au bac ---------- */
  { id: 'suivi', ref: '15.1', palier: 2, min: 35, nom: 'Justifier le choix d\'un capteur et relier la mesure à l\'avancement',
    cours: 'pages 1 et 2, I', ex: ['reconnaitre', 'capteur', 'absorbance', 'conductivite'],
    q: 'Quelle grandeur peux-tu suivre si la réaction forme un gaz ? Une espèce colorée ? Des ions ? Quelle condition le temps de réponse du capteur doit-il vérifier ?',
    r: 'Un gaz : la pression (ou le volume).<br>Une espèce colorée : l\'absorbance.<br>Des ions : la conductivité.<br>Le temps de réponse du capteur doit être très inférieur à la durée de la réaction.',
    pq: 'C\'est la première partie de presque tous les sujets complets sur ce chapitre.',
    app: ['cinetique-chimique', 'module_1a_cours', 'Cours : réactions lentes et rapides, suivi temporel'], av: [] },
  { id: 'tangente', ref: '15.7', palier: 2, min: 30, nom: 'Déterminer une vitesse volumique avec une tangente',
    cours: 'page 6, III.2.b', ex: ['apparition:question 2', 'apparition-tangente', 'signe-moins:questions 2 et 3', 'disparition-tangente'],
    q: 'La tangente à l\'origine de la courbe [P] en fonction du temps passe par le point (20 s ; 8,0 mmol·L<sup>−1</sup>). Calcule la vitesse volumique d\'apparition à la date 0. Comment évolue-t-elle ensuite ? Pourquoi ?',
    r: l(`${va} = ${fr('8,0 − 0', '20 − 0')}`, `${va} = 0,40 mmol·L<sup>−1</sup>·s<sup>−1</sup>`) + 'Elle diminue : la tangente est de moins en moins inclinée. Les réactifs sont consommés, leur concentration baisse, et c\'est un facteur cinétique.',
    pq: 'Les sujets le demandent, une fois les définitions des vitesses acquises.',
    app: ['cinetique-chimique', 'module_2_simulation', 'Atelier : lire une courbe cinétique'], av: ['vitesses'] },
  { id: 'ordre-1', ref: '15.8', palier: 2, min: 35, nom: 'Vérifier si une réaction suit une loi de vitesse d\'ordre 1',
    cours: 'pages 7 et 8, III.3', ex: ['vitesse-concentration', 'oui-non', 'droite-ln:questions 2 et 3'],
    q: 'Qu\'est-ce qu\'une loi de vitesse d\'ordre 1 par rapport à un réactif R ? Donne trois méthodes pour la reconnaître.',
    r: 'La vitesse volumique de disparition de R est proportionnelle à sa concentration :' + l(`${vd}(R) = k × [R]`) + `1. La vitesse en fonction de [R] est une droite qui passe par l'origine.<br>2. Le logarithme népérien de ${n('[R] / ' + R0)} en fonction du temps est une droite de coefficient directeur −k.<br>3. Le temps de demi-réaction ne dépend pas de la concentration initiale.`,
    pq: 'Les sujets donnent un graphique ou un tableau : il faut savoir quelle droite chercher.',
    app: ['cinetique-chimique', 'module_3a_cours', 'Cours : loi de vitesse d\'ordre 1'], av: ['vitesses'] },
  { id: 'equation', ref: '15.9', palier: 2, min: 35, nom: 'Établir et résoudre l\'équation différentielle d\'ordre 1',
    cours: 'page 8, méthode 2', ex: ['equation-diff', 'droite-ln:questions 1 et 4'],
    q: 'Une réaction est d\'ordre 1 par rapport à R. Établis l\'équation différentielle vérifiée par sa concentration, donne sa solution, puis l\'expression du temps de demi-réaction en fonction de k.',
    r: l(`−${fr('d[R]', 'dt')} = k × [R]`, `${fr('d[R]', 'dt')} + k × [R] = 0`, `[R](t) = ${R0} × ${ekt}`) + l(`${fr(R0, '2')} = ${R0} × e<sup>−k×t<sub>1/2</sub></sup>`, `−k × ${demi} = ln(${fr('1', '2')})`, `${demi} = ${fr('ln 2', 'k')}`),
    pq: 'C\'est la même méthode que pour le circuit RC ou la radioactivité. Elle suppose que l\'ordre 1 est compris.',
    app: ['cinetique-chimique', 'module_3b_cours', 'Cours : équation différentielle'], av: ['ordre-1'] },
  { id: 'mecanisme', ref: '15.10', palier: 2, min: 30, nom: 'Lire un mécanisme (intermédiaire, catalyseur, équation)',
    cours: 'page 8, IV.1, et page 9, IV.2', ex: ['ananas', 'ozone', 'ether:questions 3 et 4'],
    q: 'Un mécanisme a deux actes : ' + n('A + X → AX') + ', puis ' + n('AX + B → C + X') + '. Trouve l\'intermédiaire réactionnel, le catalyseur et l\'équation de la réaction. Justifie.',
    r: 'AX est formé, puis consommé : c\'est un intermédiaire réactionnel.<br>X est consommé, puis reformé : c\'est le catalyseur.<br>On additionne les deux actes et on simplifie ce qui est des deux côtés :' + l('A + B → C'),
    pq: 'Les sujets le demandent avec un mécanisme fourni : tout se lit dans l\'énoncé, avec les bonnes définitions.',
    app: ['cinetique-chimique', 'module_4a_cours', 'Cours : mécanisme réactionnel'], av: ['catalyseur'] },
  { id: 'sujet-javel', palier: 2, min: 50, nom: 'Traiter un sujet type bac : un colorant dans l\'eau de Javel',
    cours: 'parties I à III', ex: ['javel'],
    q: 'Refais les questions 3, 5, 7 et 10 de l\'{javel} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'absorbance proportionnelle à la concentration, l\'équation différentielle, la constante lue sur la droite, puis la date calculée avec un logarithme.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis. Sa question 11 demande l\'interprétation par les chocs, au palier suivant.',
    app: ['cinetique-chimique', 'module_5', 'Exercices guidés'], av: ['demi-reaction', 'suivi', 'tangente', 'equation'] },
  { id: 'sujet-tertiobutyle', palier: 2, min: 50, nom: 'Traiter un sujet type bac : l\'hydrolyse du chlorure de tertiobutyle',
    cours: 'parties I, II et IV', ex: ['tertiobutyle'],
    q: 'Refais les questions 3, 5, 7 et 9 de l\'{tertiobutyle} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la conductivité en fonction de l\'avancement, le temps de demi-réaction, l\'intermédiaire réactionnel, puis le sens de chaque flèche courbe.',
    pq: 'Un sujet complet : suivi par conductimétrie, puis mécanisme et flèches courbes. On le garde pour quand les indispensables sont acquis.',
    app: null, av: ['comparer-experiences', 'fleches', 'suivi', 'mecanisme'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'chocs', ref: '15.4', palier: 3, min: 20, nom: 'Interpréter les facteurs cinétiques par les chocs entre entités',
    cours: 'pages 3 et 4, II.2', ex: ['chocs', 'deux-courbes'],
    q: 'À quelles conditions deux entités réagissent-elles ? Explique, à l\'échelle microscopique, l\'effet de la concentration, puis celui de la température.',
    r: 'Il faut un choc entre elles, et que ce choc soit efficace : leur énergie doit être suffisante.<br>Concentration plus grande : les chocs sont plus fréquents.<br>Température plus grande : les chocs sont plus fréquents, et une plus grande proportion est efficace.',
    pq: 'Citer les facteurs cinétiques suffit pour la plupart des questions. L\'explication microscopique est plus rare.',
    app: ['cinetique-chimique', 'module_1_simulation', 'Simulateur : chocs efficaces'], av: ['facteurs'] },
  { id: 'vitesse-expression', palier: 3, min: 15, nom: 'Calculer une vitesse volumique à partir de l\'expression de la concentration',
    cours: 'page 6, III.2.a', ex: ['apparition:question 3'],
    q: `Pour un réactif, ${n(`[R](t) = 20 × e<sup>−0,10×t</sup>`)}, en mmol·L<sup>−1</sup> avec t en minutes. Exprime la vitesse volumique de disparition, puis calcule-la à la date 0.`,
    r: l(`${vd} = −${fr('d[R]', 'dt')}`, `${vd} = 20 × 0,10 × e<sup>−0,10×t</sup>`, `${vd} = 2,0 × e<sup>−0,10×t</sup>`) + l('À t = 0 :', `${vd} = 2,0 mmol·L<sup>−1</sup>·min<sup>−1</sup>`),
    pq: 'La plupart des sujets passent par une tangente. Ici, il faut dériver une exponentielle.',
    app: ['cinetique-chimique', 'module_2_questions', 'Questions : demi-réaction et vitesses'], av: ['vitesses'] },
  { id: 'python', ref: '15.12', palier: 3, min: 15, nom: 'Exploiter des données cinétiques en Python',
    cours: 'page 1, capacité numérique, et page 6, III.2', ex: ['eau-oxygenee:question 9'],
    q: 'Les listes C et t contiennent les concentrations d\'un réactif et les dates. Quelle expression Python donne la vitesse volumique de disparition entre les mesures i et i+1 ?',
    r: l('−(C[i+1] − C[i]) / (t[i+1] − t[i])') + 'C\'est le taux de variation de la concentration, avec un signe moins car un réactif disparaît.',
    pq: 'C\'est une capacité numérique du programme, rare dans les sujets écrits.',
    app: null, av: ['vitesses'] },
  { id: 'sujet-eau-oxygenee', palier: 3, min: 60, nom: 'Traiter un sujet long : la décomposition de l\'eau oxygénée',
    cours: 'tout le chapitre', ex: ['eau-oxygenee'],
    q: 'Refais les questions 5, 7, 8 et 10 de l\'{eau-oxygenee} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'avancement trouvé avec le volume de gaz, la vitesse à partir du débit de dioxygène, la constante calculée de deux façons, puis le rôle des ions du fer.',
    pq: 'Il faut passer d\'un volume de gaz à une vitesse volumique : c\'est un enchaînement long, qui suppose que tout le reste est solide.',
    app: null, av: ['suivi', 'tangente', 'equation', 'mecanisme', 'python'] },
  { id: 'sujet-aspirine', palier: 3, min: 60, nom: 'Traiter un sujet long sur plusieurs chapitres : la conservation de l\'aspirine',
    cours: 'pages 5 à 8, plus groupes caractéristiques, titrage et pH', ex: ['aspirine'],
    q: 'Refais les questions 7, 8 et 10 de l\'{aspirine} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la proportionnalité vérifiée par un quotient, la constante et le temps de demi-réaction, puis la date où il reste 90 % de l\'aspirine.',
    pq: 'Ce sujet demande aussi trois autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['equation'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'facteurs', 'catalyseur', 'demi-reaction', 'vitesses',
  'comparer-experiences', 'fleches',
  'tangente', 'ordre-1', 'mecanisme',
  'chocs'
];

PARCOURS.lancer({
  titre: 'Cinétique chimique', chapitre: 'Chimie, Tle spé, chapitre 15', numero: 15,
  cle: 'cinetique-chimique-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
