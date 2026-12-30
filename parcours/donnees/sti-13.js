/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 13 : énergie nucléaire
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { l, fr, nuc } = PARCOURS;      // l : un calcul par ligne ; fr : fraction ; nuc : symbole d'un noyau

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille progressive du chapitre (énoncé et correction en PDF dans exercices-sti2d/),
   dans l'ordre de la feuille. Le numéro affiché est la place dans cette liste : si un exercice est
   ajouté, retiré ou déplacé, il suffit de faire pareil ici.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   Contrôle : python3 parcours/verifier.py
   ------------------------------------------------------------ */
const EXERCICES = [
  ['reconnaitre', 'Fission, fusion ou radioactivité ?'],
  ['completer', 'Compléter une équation'],
  ['einstein', 'Relation d\'Einstein'],
  ['fusion', 'Défaut de masse d\'une fusion'],
  ['echantillon', 'Nombre de noyaux et énergie d\'un échantillon'],
  ['fission', 'Fission : calcul en unité de masse atomique'],
  ['centrale', 'Un jour dans une centrale nucléaire'],
  ['soleil', 'Le Soleil, réacteur à fusion'],
  ['brise-glace', 'Brise-glace à propulsion nucléaire']
];

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   palier : 0 indispensable à savoir, 1 indispensable à savoir faire, 2 réussir au bac, 3 aller plus loin.
            Avec un ref, le palier affiché suit le niveau validé dans docs/competences-sti2d (1 à 4) ;
            ce qu'il faut savoir avant (av) monte au moins au palier de ce qui en dépend
   ref    : numéro dans docs/competences-sti2d (donne la fréquence au bac) ; pas de ref : pas de fréquence
   min    : durée estimée ; cours : endroit du cours papier ; ex : 'exercice' ou 'exercice:questions'
            ([] si la feuille n'a pas d'exercice dessus : la compétence reste affichée)
   q, r   : question « Vérifie-toi » et réponse. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître.
   pq     : pourquoi ce palier (affiché après le tri) ; app : page du site en complément ; av : à savoir avant
   Dans q et r, {nom-exercice} écrit « exercice 9 » avec le bon numéro.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'reconnaitre', ref: '13.1', palier: 0, min: 15, nom: 'Reconnaître une fission et une fusion',
    cours: 'page 1, « Savoir reconnaître une réaction de fission ou de fusion nucléaire »', ex: ['reconnaitre'],
    q: 'Définis la fission et la fusion. Dans laquelle un neutron frappe-t-il un gros noyau ? Laquelle a lieu dans le Soleil ? Comment reconnais-tu une radioactivité ?',
    r: 'Fission : un gros noyau, frappé par un neutron, se casse en deux noyaux plus petits.<br>Fusion : deux petits noyaux s\'assemblent en un noyau plus gros. C\'est la réaction du Soleil.<br>Radioactivité : un seul noyau au départ, qui se transforme tout seul.',
    pq: 'C\'est une définition du cours : c\'est souvent la première question d\'un sujet.',
    app: ['energie-nucleaire', 'module_1a_cours', 'Cours : fission et fusion'], av: [] },
  { id: 'einstein', ref: '13.3', palier: 0, min: 20, nom: 'Connaître l\'expression de l\'énergie libérée en fonction du défaut de masse',
    cours: 'page 1, « Savoir calculer l\'énergie libérée »', ex: ['einstein:questions a et b'],
    q: 'Une réaction a un défaut de masse de 2,0 × 10<sup>−29</sup> kg. Calcule l\'énergie libérée (c = 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>). Dans quelle unité faut-il mettre la masse ?',
    r: `${l('E = |Δm| × c<sup>2</sup>', 'E = 2,0 × 10<sup>−29</sup> × (3,00 × 10<sup>8</sup>)<sup>2</sup>', 'E = 1,8 × 10<sup>−12</sup> J')}La masse se met en kilogrammes.`,
    pq: 'C\'est la formule centrale du chapitre. N\'oublie pas le carré sur la vitesse de la lumière.',
    app: ['energie-nucleaire', 'module_2b_cours', 'Cours : l\'énergie libérée'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'mev', ref: '13.5', palier: 1, min: 10, nom: 'Convertir des joules en MeV',
    cours: 'page 1, données de l\'exemple', ex: ['einstein:question c'],
    q: 'Convertis 3,2 × 10<sup>−12</sup> J en MeV (1 MeV = 1,60 × 10<sup>−13</sup> J). Et 10 MeV en joules ?',
    r: `${l(`${fr('3,2 × 10<sup>−12</sup>', '1,60 × 10<sup>−13</sup>')} = 20 MeV`, '10 × 1,60 × 10<sup>−13</sup> = 1,6 × 10<sup>−12</sup> J')}`,
    pq: 'C\'est un geste de base : la conversion est donnée, il faut seulement savoir si on multiplie ou si on divise.',
    app: ['energie-nucleaire', 'module_2_questions', 'Questions : défaut de masse et énergie'], av: ['einstein'] },
  { id: 'isoler', palier: 1, min: 15, nom: 'Retrouver un défaut de masse à partir de l\'énergie libérée',
    cours: 'page 1, « Savoir calculer l\'énergie libérée »', ex: ['einstein:question d'],
    q: 'Une réaction libère 4,5 × 10<sup>−12</sup> J. Calcule le défaut de masse (c = 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>).',
    r: `${l(`|Δm| = ${fr('E', 'c<sup>2</sup>')}`, `|Δm| = ${fr('4,5 × 10<sup>−12</sup>', '(3,00 × 10<sup>8</sup>)<sup>2</sup>')}`, '|Δm| = 5,0 × 10<sup>−29</sup> kg')}`,
    pq: 'C\'est un geste de base : la même formule, dans l\'autre sens, avec des puissances de 10.',
    app: ['energie-nucleaire', 'module_2_questions', 'Questions : défaut de masse et énergie'], av: ['einstein', 'mev'] },
  { id: 'echantillon', ref: '13.6', palier: 1, min: 25, nom: 'Calculer un nombre de noyaux et l\'énergie libérée par un échantillon',
    cours: 'pas dans le cours : méthode à prendre dans la correction de la feuille', ex: ['echantillon'],
    q: 'Un noyau a une masse de 4,0 × 10<sup>−25</sup> kg et sa fission libère 3,0 × 10<sup>−11</sup> J. Calcule le nombre de noyaux dans 2,0 g, puis l\'énergie libérée.',
    r: `La masse se met en kilogrammes.${l(`N = ${fr('2,0 × 10<sup>−3</sup>', '4,0 × 10<sup>−25</sup>')}`, 'N = 5,0 × 10<sup>21</sup> noyaux')}${l('E = 5,0 × 10<sup>21</sup> × 3,0 × 10<sup>−11</sup>', 'E = 1,5 × 10<sup>11</sup> J')}`,
    pq: 'C\'est la question la plus fréquente du chapitre au bac : deux proportionnalités à savoir faire sans aide.',
    app: ['energie-nucleaire', 'module_3a_cours', 'Cours : énergie d\'un échantillon'], av: [] },

  /* ---------- Réussir au bac ---------- */
  { id: 'equation', ref: '13.2', palier: 2, min: 20, nom: 'Compléter une équation de réaction nucléaire',
    cours: 'page 1, exemples d\'équations', ex: ['completer'],
    q: `Complète : ${nuc('235', '92', 'U')} + ${nuc('1', '0', 'n')} → ${nuc('95', '39', 'Y')} + ${nuc('139', '53', 'I')} + x ${nuc('1', '0', 'n')}. Trouve x.`,
    r: `On conserve le nombre de nucléons.${l('235 + 1 = 95 + 139 + x', 'x = 236 − 234', 'x = 2')}On vérifie les charges : 92 = 39 + 53.`,
    pq: 'C\'est la même méthode que pour la radioactivité, utile au début d\'un sujet complet.',
    app: ['energie-nucleaire', 'module_1b_cours', 'Cours : compléter une équation'], av: ['reconnaitre'] },
  { id: 'defaut', ref: '13.4', palier: 2, min: 25, nom: 'Calculer un défaut de masse',
    cours: 'page 1, exemple « Calculer l\'énergie libérée par la réaction de fusion »', ex: ['fusion', 'fission:questions a et b'],
    q: 'La masse des réactifs est 8,3509 × 10<sup>−27</sup> kg et celle des produits 8,3196 × 10<sup>−27</sup> kg. Calcule le défaut de masse. Pourquoi ne faut-il pas arrondir trop tôt ?',
    r: `On calcule produits moins réactifs.${l('Δm = 8,3196 × 10<sup>−27</sup> − 8,3509 × 10<sup>−27</sup>', 'Δm = −3,13 × 10<sup>−29</sup> kg')}Le signe moins veut dire que de la masse a disparu : de l'énergie est libérée.<br>Les deux masses sont très proches : un arrondi fait disparaître leur différence.`,
    pq: 'C\'est l\'étape la plus délicate des sujets : il faut d\'abord savoir ce qu\'on fait du résultat.',
    app: ['energie-nucleaire', 'module_2a_cours', 'Cours : le défaut de masse'], av: ['einstein'] },
  { id: 'sujet-centrale', palier: 2, min: 45, nom: 'Traiter un sujet type bac : un jour dans une centrale nucléaire',
    cours: 'page 1 en entier', ex: ['centrale'],
    q: 'Refais les questions 2, 3 et 6 de l\'{centrale} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : le défaut de masse avec tous les neutrons, l\'énergie d\'une fission, puis le nombre de fissions en un jour et la masse d\'uranium.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['energie-nucleaire', 'module_3_questions', 'Questions : énergie d\'un échantillon'], av: ['mev', 'echantillon', 'equation', 'defaut'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'comparer', palier: 3, min: 15, nom: 'Comparer l\'énergie libérée par nucléon pour une fission et une fusion',
    cours: 'page 1, « Savoir calculer l\'énergie libérée »', ex: ['fission:question c'],
    q: 'Une fission libère 200 MeV pour 236 nucléons, une fusion 17,6 MeV pour 5 nucléons. Laquelle libère le plus d\'énergie par nucléon ?',
    r: `${l(`${fr('200', '236')} = 0,85 MeV par nucléon`, `${fr('17,6', '5')} = 3,5 MeV par nucléon`)}La fusion libère environ 4 fois plus d'énergie par nucléon.`,
    pq: 'C\'est une comparaison qui demande du recul : rien d\'autre dans le chapitre ne s\'appuie dessus.',
    app: ['energie-nucleaire', 'module_3b_cours', 'Cours : comparaison avec le pétrole'], av: ['reconnaitre', 'mev'] },
  { id: 'sujet-soleil', palier: 3, min: 45, nom: 'Traiter un sujet difficile : le Soleil, réacteur à fusion',
    cours: 'page 1 en entier', ex: ['soleil'],
    q: 'Refais les questions 1, 3 et 4 de l\'{soleil} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la particule trouvée avec les lois de conservation, le défaut de masse avec les bons coefficients, puis le nombre de noyaux formés en une seconde.',
    pq: 'Les calculs enchaînent de très grandes et de très petites puissances de 10 : à garder pour la fin.',
    app: null, av: ['equation', 'defaut', 'echantillon'] },
  { id: 'sujet-brise-glace', palier: 3, min: 50, nom: 'Traiter un sujet long : le brise-glace à propulsion nucléaire',
    cours: 'page 1, plus les chapitres 1, 6, 7, 8, 9 et 12', ex: ['brise-glace'],
    q: 'Refais les questions 1, 3 et 4 de l\'{brise-glace} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la masse d\'uranium à partir de l\'énergie d\'un jour, le couple à partir de la puissance d\'une hélice, puis la force à partir du travail.',
    pq: 'Ce sujet reprend six autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['echantillon'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['reconnaitre', 'einstein', 'isoler', 'echantillon', 'defaut', 'sujet-soleil'];

PARCOURS.lancer({
  titre: 'Énergie nucléaire', chapitre: 'Physique, Tle STI2D, chapitre 13', numero: 13,
  cle: 'energie-nucleaire-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
