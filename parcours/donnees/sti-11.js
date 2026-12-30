/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 11 : changements d'état et transferts thermiques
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
  ['etats', 'États et changements d\'état'],
  ['diagramme', 'Diagramme d\'état de l\'eau'],
  ['temperature', 'Changer la température'],
  ['changer', 'Changer d\'état'],
  ['etapes', 'Schéma des étapes'],
  ['casserole', 'Casserole oubliée'],
  ['pare-brise', 'Dégivrage d\'un pare-brise'],
  ['pompe', 'Pompe à chaleur'],
  ['sterilisateur', 'Stérilisateur d\'hôpital']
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
  { id: 'nommer', ref: '11.6', palier: 0, min: 10, nom: 'Nommer les changements d\'état',
    cours: 'page 1, « Diagramme d\'état (P,T) »', ex: ['etats:questions a, b et c'],
    q: 'Donne le nom des passages solide → liquide, liquide → gaz, gaz → liquide, liquide → solide, solide → gaz et gaz → solide. Lesquels demandent un apport d\'énergie ?',
    r: 'Fusion, vaporisation, liquéfaction, solidification, sublimation, condensation.<br>Demandent de l\'énergie : fusion, vaporisation, sublimation. Les autres en cèdent.',
    pq: 'C\'est du vocabulaire de base, sans lequel on ne choisit pas la bonne donnée dans un calcul.',
    app: ['changements-etat', 'module_1_cours', 'Cours : états de la matière et liaison hydrogène'], av: [] },
  { id: 'liaison-hydrogene', ref: '11.4', palier: 0, min: 10, nom: 'Connaître la liaison hydrogène et ses effets pour l\'eau',
    cours: 'page 1, « Liaison hydrogène pour l\'eau »', ex: ['etats:question d'],
    q: 'Qu\'est-ce qu\'une liaison hydrogène dans l\'eau ? Cite un effet visible dans un verre d\'eau avec des glaçons.',
    r: 'C\'est une attraction entre un atome d\'hydrogène d\'une molécule d\'eau et l\'atome d\'oxygène d\'une molécule voisine.<br>L\'eau solide est moins dense que l\'eau liquide : les glaçons flottent.',
    pq: 'C\'est une connaissance du cours, courte et sans calcul.',
    app: ['changements-etat', 'module_1_cours', 'Cours : états de la matière et liaison hydrogène'], av: [] },
  { id: 'chauffer', ref: '11.2', palier: 0, min: 20, nom: 'Connaître l\'expression de l\'énergie d\'un changement de température en fonction de la masse, de la capacité thermique massique et des températures',
    cours: 'page 1, « Énergie correspondant à un changement de température »', ex: ['temperature:questions a, b et c'],
    q: 'Calcule l\'énergie nécessaire pour chauffer 0,50 kg d\'eau de 20 °C à 100 °C (c = 4180 J·kg<sup>−1</sup>·K<sup>−1</sup>). Que veut dire un résultat négatif ?',
    r: `${l('Q = m × c × (T<sub>f</sub> − T<sub>i</sub>)', 'Q = 0,50 × 4180 × (100 − 20)', 'Q = 1,7 × 10<sup>5</sup> J')}Un résultat négatif veut dire que le corps cède de l'énergie : il refroidit.`,
    pq: 'C\'est une formule du cours, demandée dans presque un sujet sur deux.',
    app: ['changements-etat', 'module_3_cours', 'Cours : énergie et changement de température'], av: [] },
  { id: 'changement', ref: '11.1', palier: 0, min: 15, nom: 'Connaître l\'expression de l\'énergie d\'un changement d\'état en fonction de la masse et de l\'énergie massique de changement d\'état',
    cours: 'page 1, « Changements d\'état et énergie »', ex: ['changer:questions a, b, c et e'],
    q: 'Calcule l\'énergie nécessaire pour faire fondre 2,0 kg de glace déjà à 0 °C (L<sub>fusion</sub> = 333 kJ·kg<sup>−1</sup>). Comment évolue la température pendant la fusion ?',
    r: `${l('E = m × L<sub>fusion</sub>', 'E = 2,0 × 333', 'E = 666 kJ')}La température reste à 0 °C jusqu'à la fin de la fusion.`,
    pq: 'C\'est une formule du cours. Pendant un changement d\'état, il n\'y a pas de différence de température.',
    app: ['changements-etat', 'module_4_cours', 'Cours : énergie et changement d\'état'], av: ['nommer'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'isoler', palier: 1, min: 20, nom: 'Choisir la bonne formule et isoler une masse, une température ou une capacité thermique massique',
    cours: 'page 1, « Changements d\'état et énergie »', ex: ['temperature:question d', 'changer:question d'],
    q: 'On fournit 666 kJ à de la glace à 0 °C (L<sub>fusion</sub> = 333 kJ·kg<sup>−1</sup>). Quelle masse fond ? On fournit 9,0 kJ à 0,20 kg de métal, qui gagne 50 °C : calcule sa capacité thermique massique.',
    r: `Changement d'état :${l(`m = ${fr('E', 'L<sub>fusion</sub>')}`, `m = ${fr('666', '333')}`, 'm = 2,0 kg')}Changement de température :${l(`c = ${fr('Q', 'm × ΔT')}`, `c = ${fr('9,0 × 10<sup>3</sup>', '0,20 × 50')}`, 'c = 900 J·kg<sup>−1</sup>·K<sup>−1</sup>')}`,
    pq: 'C\'est un geste de base : se demander d\'abord si la température change ou si l\'état change.',
    app: ['changements-etat', 'module_4_questions', 'Questions : énergie et changement d\'état'], av: ['chauffer', 'changement'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'etapes', ref: '11.3', palier: 2, min: 30, nom: 'Décomposer une transformation en étapes et additionner les énergies',
    cours: 'page 1, « Changements d\'état et énergie »', ex: ['etapes', 'casserole'],
    q: 'On chauffe 1,0 kg de glace de −10 °C jusqu\'à de l\'eau liquide à 20 °C. Quelles sont les étapes ? Calcule l\'énergie totale (c<sub>glace</sub> = 2090 et c<sub>eau</sub> = 4180 J·kg<sup>−1</sup>·K<sup>−1</sup> ; L<sub>fusion</sub> = 333 kJ·kg<sup>−1</sup>).',
    r: `Glace de −10 °C à 0 °C, fusion à 0 °C, puis eau de 0 °C à 20 °C.${l('Q<sub>1</sub> = 1,0 × 2090 × 10 = 20,9 × 10<sup>3</sup> J', 'E<sub>2</sub> = 1,0 × 333 = 333 kJ', 'Q<sub>3</sub> = 1,0 × 4180 × 20 = 83,6 × 10<sup>3</sup> J', 'E = 20,9 + 333 + 83,6 = 438 kJ')}`,
    pq: 'C\'est la question centrale des sujets. Il faut d\'abord maîtriser chaque formule seule.',
    app: ['changements-etat', 'module_5b_cours', 'Cours : plusieurs étapes'], av: ['isoler'] },
  { id: 'diagramme', ref: '11.5', palier: 2, min: 15, nom: 'Trouver un état physique sur un diagramme (P, T)',
    cours: 'page 1, « Diagramme d\'état (P,T) »', ex: ['diagramme'],
    q: 'Sur le diagramme de l\'eau, où sont les zones solide, liquide et gaz ? En montagne, la pression est plus faible : l\'eau bout-elle au-dessus ou au-dessous de 100 °C ?',
    r: 'Solide : à gauche (basses températures). Gaz : en bas à droite (basses pressions). Liquide : en haut, entre les deux.<br>L\'eau bout au-dessous de 100 °C quand la pression diminue.',
    pq: 'C\'est une lecture de graphique, utile dans les sujets sur les pompes à chaleur ou les autoclaves.',
    app: ['changements-etat', 'module_2a_cours', 'Cours : lire le diagramme d\'état'], av: ['nommer'] },
  { id: 'sujet-pare-brise', palier: 2, min: 40, nom: 'Traiter un sujet type bac : le dégivrage d\'un pare-brise',
    cours: 'page 1 en entier', ex: ['pare-brise'],
    q: 'Refais les questions 1, 3 et 5 de l\'{pare-brise} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'épaisseur en mètres pour trouver le volume, les deux étapes de l\'énergie, puis la durée avec la puissance vraiment reçue par la glace.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['changements-etat', 'module_5_questions', 'Questions : schéma des étapes'], av: ['etapes'] },
  { id: 'sujet-pompe', palier: 2, min: 45, nom: 'Traiter un sujet type bac : la pompe à chaleur',
    cours: 'page 1 en entier', ex: ['pompe'],
    q: 'Refais les questions 2, 5 et 6 de l\'{pompe} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la lecture de la courbe, les trois étapes d\'un refroidissement avec leur signe négatif, puis la puissance avec la masse de fluide par seconde.',
    pq: 'Un sujet complet réunit le diagramme et les étapes : on le garde pour quand les indispensables sont acquis.',
    app: ['changements-etat', 'module_5c_cours', 'Cours : refroidissement'], av: ['etapes', 'diagramme'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-sterilisateur', palier: 3, min: 50, nom: 'Traiter un sujet long : le stérilisateur d\'hôpital',
    cours: 'page 1, plus les chapitres 1, 4, 5 et 9', ex: ['sterilisateur'],
    q: 'Refais les questions 2, 3 et 5 de l\'{sterilisateur} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : les deux étapes, la durée avec le rendement, puis la force à partir de la pression relative et de la surface du couvercle.',
    pq: 'Ce sujet reprend aussi la pression, l\'électricité et le flux thermique : il suppose que tout le reste est solide.',
    app: null, av: ['etapes'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['nommer', 'chauffer', 'changement', 'isoler', 'etapes', 'diagramme', 'sujet-sterilisateur'];

PARCOURS.lancer({
  titre: 'Changements d\'état et transferts thermiques', chapitre: 'Physique, Tle STI2D, chapitre 11', numero: 11,
  cle: 'changements-etat-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
