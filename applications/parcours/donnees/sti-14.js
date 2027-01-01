/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 14 : combustions
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { l, fr } = PARCOURS;      // l : un calcul par ligne ; fr : fraction

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille progressive du chapitre (énoncé et correction en PDF dans exercices-sti2d/),
   dans l'ordre de la feuille. Le numéro affiché est la place dans cette liste : si un exercice est
   ajouté, retiré ou déplacé, il suffit de faire pareil ici.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   Contrôle : python3 parcours/verifier.py
   ------------------------------------------------------------ */
const EXERCICES = [
  ['masse-molaire', 'Masse molaire'],
  ['quantite', 'Quantité de matière et masse'],
  ['masse-volumique', 'Masse volumique'],
  ['equation', 'Équation d\'une combustion'],
  ['relations', 'Relations entre quantités de matière'],
  ['co2', 'Masse de dioxyde de carbone formé'],
  ['calorifique', 'Pouvoir calorifique'],
  ['chaudiere', 'Chaudière à condensation'],
  ['bioethanol', 'Essence ou bioéthanol ?'],
  ['methanisation', 'Méthanisation à la ferme'],
  ['bois', 'Chauffer une maison au bois']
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
  { id: 'masse-molaire', ref: '14.3', palier: 0, min: 10, nom: 'Calculer une masse molaire',
    cours: 'page 1, « Formules utilisées »', ex: ['masse-molaire'],
    q: 'Calcule la masse molaire du butane C<sub>4</sub>H<sub>10</sub> (M(C) = 12 g·mol<sup>−1</sup> ; M(H) = 1 g·mol<sup>−1</sup>).',
    r: `${l('M = 4 × 12 + 10 × 1', 'M = 58 g·mol<sup>−1</sup>')}`,
    pq: 'C\'est la première étape de presque tous les calculs du chapitre.',
    app: ['combustions', 'module_3a_cours', 'Cours : quantité de matière avec une masse'], av: [] },
  { id: 'quantite', ref: '14.2', palier: 0, min: 15, nom: 'Connaître l\'expression de la quantité de matière en fonction de la masse et de la masse molaire',
    cours: 'page 1, « Formules utilisées »', ex: ['quantite'],
    q: 'Calcule la quantité de matière de 88 g de dioxyde de carbone (M = 44 g·mol<sup>−1</sup>). Et la masse de 0,50 mol ?',
    r: `${l(`n = ${fr('m', 'M')}`, `n = ${fr('88', '44')}`, 'n = 2,0 mol')}${l('m = n × M', 'm = 0,50 × 44', 'm = 22 g')}`,
    pq: 'C\'est une formule du cours, demandée dans presque un sujet sur deux.',
    app: ['combustions', 'module_3a_cours', 'Cours : quantité de matière avec une masse'], av: ['masse-molaire'] },
  { id: 'masse-volumique', ref: '14.7', palier: 0, min: 15, nom: 'Connaître l\'expression de la masse en fonction de la masse volumique et du volume',
    cours: 'pas dans le cours de ce chapitre : notion des années précédentes', ex: ['masse-volumique'],
    q: 'Calcule la masse de 20 L d\'essence (ρ = 0,75 kg·L<sup>−1</sup>). Quel volume occupent 3,0 kg d\'essence ?',
    r: `${l('m = ρ × V', 'm = 0,75 × 20', 'm = 15 kg')}${l(`V = ${fr('m', 'ρ')}`, `V = ${fr('3,0', '0,75')}`, 'V = 4,0 L')}`,
    pq: 'C\'est une formule de base, demandée très souvent : les combustibles liquides sont donnés en litres.',
    app: ['combustions', 'module_3b_cours', 'Cours : quantité de matière avec un volume'], av: [] },
  { id: 'concentration', ref: '14.8', palier: 0, min: 10, nom: 'Connaître l\'expression de la quantité de matière en fonction de la concentration et du volume',
    cours: 'page 1, « Formules utilisées »', ex: [],
    q: 'Calcule la quantité de matière dissoute dans 250 mL d\'une solution à 0,20 mol·L<sup>−1</sup>.',
    r: `Le volume se met en litres.${l('n = c × V', 'n = 0,20 × 0,250', 'n = 5,0 × 10<sup>−2</sup> mol')}`,
    pq: 'C\'est une formule du cours. Elle resservira dans les chapitres sur l\'oxydoréduction et les acides.',
    app: ['combustions', 'module_3b_cours', 'Cours : quantité de matière avec un volume'], av: [] },
  { id: 'pouvoir', ref: '14.6', palier: 0, min: 15, nom: 'Connaître l\'expression de l\'énergie libérée en fonction de la masse et du pouvoir calorifique',
    cours: 'page 1, « Pouvoir calorifique »', ex: ['calorifique'],
    q: 'Qu\'est-ce que le pouvoir calorifique ? Calcule l\'énergie libérée par la combustion de 2,0 kg de propane (46 MJ·kg<sup>−1</sup>).',
    r: `C'est l'énergie libérée par la combustion de 1 kg de combustible.${l('E = m × PC', 'E = 2,0 × 46', 'E = 92 MJ')}`,
    pq: 'C\'est une définition et une formule du cours, demandées souvent au bac.',
    app: ['combustions', 'module_5_cours', 'Cours : l\'énergie libérée'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'equation', ref: '14.1', palier: 1, min: 25, nom: 'Écrire et ajuster une équation de combustion',
    cours: 'page 1, « Exercice-type », question 1', ex: ['equation'],
    q: 'Écris l\'équation de la combustion complète du butane C<sub>4</sub>H<sub>10</sub> dans le dioxygène.',
    r: `Les produits sont le dioxyde de carbone et l'eau. On ajuste C, puis H, puis O.${l(`C<sub>4</sub>H<sub>10</sub> + ${fr('13', '2')} O<sub>2</sub> → 4 CO<sub>2</sub> + 5 H<sub>2</sub>O`, '2 C<sub>4</sub>H<sub>10</sub> + 13 O<sub>2</sub> → 8 CO<sub>2</sub> + 10 H<sub>2</sub>O')}`,
    pq: 'C\'est le geste de base du chapitre : si l\'équation est fausse, toute la suite l\'est aussi.',
    app: ['combustions', 'module_2_cours', 'Cours : équilibrer une combustion'], av: [] },
  { id: 'proportions', ref: '14.4', palier: 1, min: 20, nom: 'Utiliser les proportions de l\'équation pour relier deux quantités de matière',
    cours: 'page 1, « Formules utilisées »', ex: ['relations'],
    q: 'C<sub>3</sub>H<sub>8</sub> + 5 O<sub>2</sub> → 3 CO<sub>2</sub> + 4 H<sub>2</sub>O : on brûle 2,0 mol de propane. Calcule la quantité de matière de dioxyde de carbone formé et de dioxygène consommé.',
    r: `${l(`${fr('n(CO<sub>2</sub>)', '3')} = ${fr('n(C<sub>3</sub>H<sub>8</sub>)', '1')}`, 'n(CO<sub>2</sub>) = 3 × 2,0 = 6,0 mol', 'n(O<sub>2</sub>) = 5 × 2,0 = 10 mol')}`,
    pq: 'C\'est un geste de base, très demandé : il fait passer du combustible au produit formé.',
    app: ['combustions', 'module_4_cours', 'Cours : relations stœchiométriques'], av: ['equation'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'co2', ref: '14.5', palier: 2, min: 25, nom: 'Calculer la masse de CO<sub>2</sub> formée par une combustion',
    cours: 'page 1, « Calcul de la masse de produit formé »', ex: ['co2'],
    q: 'CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O : on brûle 32 g de méthane. Calcule la masse de dioxyde de carbone formé (M(CH<sub>4</sub>) = 16 et M(CO<sub>2</sub>) = 44 g·mol<sup>−1</sup>).',
    r: `Trois étapes : masse → moles, proportions, moles → masse.${l(`n(CH<sub>4</sub>) = ${fr('32', '16')} = 2,0 mol`, 'n(CO<sub>2</sub>) = n(CH<sub>4</sub>) = 2,0 mol', 'm(CO<sub>2</sub>) = 2,0 × 44', 'm(CO<sub>2</sub>) = 88 g')}`,
    pq: 'C\'est la question type des sujets : elle enchaîne trois gestes à maîtriser d\'abord un par un.',
    app: ['combustions', 'module_1', 'L\'exercice type et la méthode'], av: ['quantite', 'proportions'] },
  { id: 'sujet-bioethanol', palier: 2, min: 45, nom: 'Traiter un sujet type bac : essence ou bioéthanol ?',
    cours: 'page 1 en entier', ex: ['bioethanol'],
    q: 'Refais les questions 1, 3 et 5 de l\'{bioethanol} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la masse à partir du volume, la masse de dioxyde de carbone en trois étapes, puis la masse et le volume d\'éthanol qui libèrent la même énergie.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['combustions', 'module_6', 'L\'exemple du cours, pas à pas'], av: ['masse-volumique', 'pouvoir', 'co2'] },
  { id: 'sujet-methanisation', palier: 2, min: 45, nom: 'Traiter un sujet type bac : la méthanisation à la ferme',
    cours: 'page 1 en entier', ex: ['methanisation'],
    q: 'Refais les questions 1, 3 et 6 de l\'{methanisation} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la quantité de matière à partir du volume d\'une mole de gaz, l\'énergie libérée, puis la masse de dioxyde de carbone.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['combustions', 'module_6_entrainement', 'Entraînement : exercices complets'], av: ['pouvoir', 'co2'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'chaudiere', palier: 3, min: 25, nom: 'Étudier une chaudière à condensation',
    cours: 'page 1, plus le chapitre 11 (changement d\'état)', ex: ['chaudiere'],
    q: 'Pourquoi une chaudière à condensation récupère-t-elle plus d\'énergie ? Calcule l\'énergie cédée par 0,50 kg de vapeur d\'eau qui se liquéfie (L = 2,26 × 10<sup>3</sup> kJ·kg<sup>−1</sup>).',
    r: `L'eau formée est de la vapeur. En se liquéfiant, elle cède de l'énergie, perdue dans une chaudière classique.${l('E = m × L', 'E = 0,50 × 2,26 × 10<sup>3</sup>', 'E = 1,13 × 10<sup>3</sup> kJ')}`,
    pq: 'Il faut réunir la combustion et les changements d\'état : cela demande du recul.',
    app: ['combustions', 'module_5', 'Questions : l\'énergie libérée'], av: ['proportions', 'pouvoir'] },
  { id: 'sujet-bois', palier: 3, min: 50, nom: 'Traiter un sujet long : chauffer une maison au bois',
    cours: 'page 1, plus les chapitres 1, 3, 5 et 11', ex: ['bois'],
    q: 'Refais les questions 1, 3 et 4 de l\'{bois} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : le flux thermique égal à la puissance utile, le rendement qui augmente l\'énergie à libérer, puis l\'équation et la masse de dioxyde de carbone.',
    pq: 'Ce sujet reprend quatre autres chapitres : il suppose que tout le reste est solide.',
    app: null, av: ['pouvoir', 'co2'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['masse-molaire', 'quantite', 'pouvoir', 'equation', 'proportions', 'co2', 'sujet-bois'];

PARCOURS.lancer({
  titre: 'Combustions', chapitre: 'Chimie, Tle STI2D, chapitre 14', numero: 14,
  cle: 'combustions-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
