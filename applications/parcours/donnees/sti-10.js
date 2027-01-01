/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 10 : énergie transportée par la lumière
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
  ['longueur-onde', 'Fréquence et longueur d\'onde'],
  ['photon', 'Énergie d\'un photon'],
  ['absorption', 'Absorption et émission'],
  ['recues', 'Puissance et énergie reçues'],
  ['rendement', 'Rendement d\'un capteur'],
  ['chauffer', 'Chauffer de l\'eau'],
  ['caracteristique', 'Caractéristique d\'un panneau'],
  ['piscine', 'Chauffer une piscine'],
  ['toiture', 'Toiture photovoltaïque'],
  ['chauffe-eau', 'Chauffe-eau solaire'],
  ['refuge', 'Refuge de montagne autonome']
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
  { id: 'conversions', ref: '10.1', palier: 0, min: 10, nom: 'Distinguer conversion photothermique et conversion photoélectrique',
    cours: 'page 1, premier schéma', ex: ['rendement:question c'],
    q: 'Quelle énergie fournit un panneau solaire thermique ? Et un panneau photovoltaïque ? Donne le nom de chaque conversion.',
    r: 'Panneau thermique : énergie lumineuse → énergie thermique, conversion photothermique.<br>Panneau photovoltaïque : énergie lumineuse → énergie électrique, conversion photoélectrique.',
    pq: 'C\'est une connaissance du cours : elle fixe la chaîne d\'énergie de tout le sujet.',
    app: ['energie-lumiere', 'module_1_cours', 'Cours : récupérer l\'énergie lumineuse'], av: [] },
  { id: 'longueur-onde', ref: '10.2', palier: 0, min: 15, nom: 'Connaître l\'expression de la longueur d\'onde en fonction de la célérité et de la fréquence',
    cours: 'page 1, « Conversion photoélectrique »', ex: ['longueur-onde:questions a et b'],
    q: 'Une onde électromagnétique a une fréquence de 6,0 × 10<sup>14</sup> Hz. Calcule sa longueur d\'onde (c = 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>).',
    r: `${l(`λ = ${fr('c', 'f')}`, `λ = ${fr('3,00 × 10<sup>8</sup>', '6,0 × 10<sup>14</sup>')}`, 'λ = 5,0 × 10<sup>−7</sup> m, soit 500 nm')}`,
    pq: 'C\'est une formule du cours, demandée souvent, ici et dans le chapitre sur les ondes électromagnétiques.',
    app: ['energie-lumiere', 'module_3a_cours', 'Cours : fréquence et longueur d\'onde'], av: [] },
  { id: 'photon', ref: '10.3', palier: 0, min: 20, nom: 'Connaître l\'expression de l\'énergie d\'un photon en fonction de la fréquence ; interpréter absorption et émission',
    cours: 'page 2, « Interaction entre la matière et la lumière »', ex: ['photon:questions a, b et d', 'absorption:questions a et b'],
    q: 'Calcule l\'énergie d\'un photon de fréquence 5,0 × 10<sup>14</sup> Hz (h = 6,63 × 10<sup>−34</sup> J·s). Que fait l\'électron quand l\'atome absorbe un photon ? Quand il en émet un ?',
    r: `${l('ΔE = h × f', 'ΔE = 6,63 × 10<sup>−34</sup> × 5,0 × 10<sup>14</sup>', 'ΔE = 3,3 × 10<sup>−19</sup> J')}Absorption : l'électron gagne de l'énergie et monte à un niveau plus élevé.<br>Émission : l'électron perd de l'énergie et descend.`,
    pq: 'C\'est une formule du cours. Elle explique le fonctionnement d\'une LED et d\'une cellule photovoltaïque.',
    app: ['energie-lumiere', 'module_3b_cours', 'Cours : photons et niveaux d\'énergie'], av: ['longueur-onde'] },
  { id: 'echauffement', ref: '10.4', palier: 0, min: 20, nom: 'Connaître l\'expression de l\'énergie d\'un échauffement en fonction de la masse, de la capacité thermique massique et des températures',
    cours: 'page 1, « Conversion photothermique »', ex: ['chauffer:questions a et b'],
    q: 'Calcule l\'énergie nécessaire pour chauffer 100 kg d\'eau de 20 °C à 50 °C (c = 4180 J·kg<sup>−1</sup>·K<sup>−1</sup>).',
    r: `${l('Q = m × c × (T<sub>f</sub> − T<sub>i</sub>)', 'Q = 100 × 4180 × (50 − 20)', 'Q = 1,3 × 10<sup>7</sup> J')}`,
    pq: 'C\'est une formule du cours, demandée dans presque un sujet sur deux.',
    app: ['energie-lumiere', 'module_2_cours', 'Cours : conversion photothermique'], av: [] },
  { id: 'electrique', ref: '10.6', palier: 0, min: 10, nom: 'Connaître l\'expression de la puissance électrique en fonction de la tension et de l\'intensité',
    cours: 'page 2, « Caractéristique I = f(U) »', ex: ['caracteristique:question b'],
    q: 'Un panneau fournit 5,0 A sous 30 V. Calcule la puissance électrique.',
    r: `${l('P = U × I', 'P = 30 × 5,0', 'P = 150 W')}`,
    pq: 'C\'est une formule du cours, déjà vue les années précédentes et toujours utile.',
    app: ['energie-lumiere', 'module_4_cours', 'Cours : panneau photovoltaïque et puissance solaire'], av: [] },
  { id: 'recue', ref: '10.7', palier: 0, min: 15, nom: 'Connaître l\'expression de la puissance lumineuse reçue en fonction de la puissance surfacique et de la surface',
    cours: 'page 2, « Calculs avec la puissance solaire »', ex: ['recues:questions a, b et c'],
    q: 'Le Soleil apporte 600 W·m<sup>−2</sup>. Calcule la puissance reçue par un panneau de 1,5 m<sup>2</sup>.',
    r: `${l('P = P<sub>surfacique</sub> × S', 'P = 600 × 1,5', 'P = 900 W')}L'unité W·m<sup>−2</sup> aide : c'est la puissance pour 1 m<sup>2</sup>.`,
    pq: 'C\'est une formule du cours, et le point de départ de tous les calculs de rendement d\'un panneau.',
    app: ['energie-lumiere', 'module_4_cours', 'Cours : panneau photovoltaïque et puissance solaire'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'isoler', palier: 1, min: 25, nom: 'Isoler une fréquence, une surface ou une température, et convertir les joules en électronvolts',
    cours: 'pages 1 et 2, formules', ex: ['longueur-onde:question c', 'photon:question c', 'absorption:question c', 'recues:question d', 'chauffer:question c'],
    q: 'On fournit 209 kJ à 1,0 kg d\'eau (c = 4180 J·kg<sup>−1</sup>·K<sup>−1</sup>). Calcule l\'élévation de température. Quelle surface de panneau faut-il pour recevoir 4,0 kW sous 800 W·m<sup>−2</sup> ?',
    r: `${l(`Q = m × c × ΔT donc ΔT = ${fr('Q', 'm × c')}`, `ΔT = ${fr('209 × 10<sup>3</sup>', '1,0 × 4180')}`, 'ΔT = 50 °C')}${l(`S = ${fr('P', 'P<sub>surfacique</sub>')}`, `S = ${fr('4,0 × 10<sup>3</sup>', '800')}`, 'S = 5,0 m<sup>2</sup>')}`,
    pq: 'C\'est un geste de base : les sujets demandent une surface de panneaux ou une température finale.',
    app: ['energie-lumiere', 'module_2_questions', 'Questions : conversion photothermique'], av: ['photon', 'echauffement', 'recue'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'rendement', ref: '10.8', palier: 2, min: 20, nom: 'Calculer le rendement d\'un panneau ou d\'un capteur solaire',
    cours: 'page 1, « Rendement », et page 2, « Calculs avec la puissance solaire »', ex: ['rendement', 'piscine'],
    q: 'Un panneau de 2,0 m<sup>2</sup> reçoit 1000 W·m<sup>−2</sup> et fournit 360 W. Calcule son rendement.',
    r: `On calcule d'abord la puissance reçue.${l('P<sub>reçue</sub> = 1000 × 2,0 = 2000 W', `η = ${fr('360', '2000')}`, 'η = 0,18, soit 18 %')}`,
    pq: 'Les sujets le demandent, mais il faut d\'abord savoir calculer la puissance reçue.',
    app: ['energie-lumiere', 'module_1_questions', 'Questions : capteurs et rendement'], av: ['conversions', 'recue'] },
  { id: 'panneau', ref: '10.5', palier: 2, min: 20, nom: 'Lire la caractéristique intensité-tension d\'un panneau et trouver le point de puissance maximale',
    cours: 'page 2, « Caractéristique I = f(U) d\'un panneau photovoltaïque »', ex: ['caracteristique'],
    q: 'Pour un panneau, on lit trois points : (10 V ; 5,0 A), (18 V ; 4,8 A) et (21 V ; 1,0 A). Lequel est le meilleur point de fonctionnement ?',
    r: `On calcule la puissance pour chaque point.${l('10 × 5,0 = 50 W', '18 × 4,8 = 86 W', '21 × 1,0 = 21 W')}Le meilleur est le deuxième, là où la courbe fait un coude.`,
    pq: 'C\'est une lecture de graphique que les sujets aiment bien, une fois la puissance électrique connue.',
    app: ['energie-lumiere', 'module_4_questions', 'Questions : panneau photovoltaïque'], av: ['electrique'] },
  { id: 'sujet-toiture', palier: 2, min: 45, nom: 'Traiter un sujet type bac : la toiture photovoltaïque',
    cours: 'pages 1 et 2', ex: ['toiture'],
    q: 'Refais les questions 1, 3 et 4 de l\'{toiture} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la longueur d\'onde maximale avec l\'énergie en joules, la puissance maximale lue sur la courbe, puis le rendement avec la puissance reçue.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['energie-lumiere', 'module_4_questions', 'Questions : panneau photovoltaïque'], av: ['isoler', 'rendement', 'panneau'] },
  { id: 'sujet-chauffe-eau', palier: 2, min: 40, nom: 'Traiter un sujet type bac : le chauffe-eau solaire',
    cours: 'page 1, « Conversion photothermique »', ex: ['chauffe-eau'],
    q: 'Refais les questions 2, 3 et 6 de l\'{chauffe-eau} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'énergie en joules puis en kWh, le rendement qui augmente l\'énergie à recevoir, puis le complément électrique par différence.',
    pq: 'Un sujet complet réunit la partie thermique du chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['energie-lumiere', 'module_2_questions', 'Questions : conversion photothermique'], av: ['conversions', 'isoler', 'rendement'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-refuge', palier: 3, min: 45, nom: 'Traiter un sujet long : un refuge de montagne autonome',
    cours: 'page 2, plus les chapitres 1, 2, 3, 5 et 9', ex: ['refuge'],
    q: 'Refais les questions 1, 3 et 4 de l\'{refuge} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la puissance fournie avec le rendement, la capacité des batteries à partir de l\'énergie, puis le flux thermique à travers les parois.',
    pq: 'Ce sujet reprend cinq autres chapitres : il suppose que tout le reste est solide.',
    app: null, av: ['rendement'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['longueur-onde', 'echauffement', 'recue', 'isoler', 'panneau', 'rendement', 'sujet-refuge'];

PARCOURS.lancer({
  titre: 'Énergie transportée par la lumière', chapitre: 'Physique, Tle STI2D, chapitre 10', numero: 10,
  cle: 'energie-lumiere-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
