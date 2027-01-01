/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 9 : statique des fluides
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
  ['unites', 'Unités de pression et de surface'],
  ['force', 'Pression et force pressante'],
  ['relative', 'Pression absolue et pression relative'],
  ['liquide', 'Pression dans un liquide'],
  ['profondeur', 'Trouver une profondeur ou une masse volumique'],
  ['chateau', 'Château d\'eau'],
  ['cric', 'Cric hydraulique'],
  ['sous-marin', 'Sous-marin d\'exploration'],
  ['immeuble', 'Alimenter un immeuble en eau'],
  ['barrage', 'Barrage hydroélectrique']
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
  { id: 'origine', ref: '9.1', palier: 0, min: 5, nom: 'Expliquer l\'origine de la pression',
    cours: 'page 1, « Connaître l\'origine de la pression »', ex: [],
    q: 'D\'où vient la pression exercée par un gaz sur les parois d\'un ballon ? Pourquoi augmente-t-elle quand on ajoute du gaz ?',
    r: 'Les molécules bougent sans arrêt et cognent les parois : ces chocs créent la pression.<br>Avec plus de molécules, il y a plus de chocs, donc la pression augmente.',
    pq: 'C\'est une connaissance du cours, courte à apprendre et sans calcul.',
    app: ['statique-fluides', 'module_1_cours', 'Cours : pression et force pressante'], av: [] },
  { id: 'force', ref: '9.3', palier: 0, min: 15, nom: 'Connaître l\'expression de la pression en fonction de la force pressante et de la surface',
    cours: 'page 1, « Faire le lien entre pression et force »', ex: ['force:questions a et b'],
    q: 'Une force de 500 N s\'exerce sur une surface de 0,020 m<sup>2</sup>. Calcule la pression. Que devient-elle si la surface est 10 fois plus petite ?',
    r: `${l(`P = ${fr('F', 'S')}`, `P = ${fr('500', '0,020')}`, 'P = 2,5 × 10<sup>4</sup> Pa')}La pression est 10 fois plus grande.`,
    pq: 'C\'est une formule du cours. Elle explique aussi bien un talon aiguille qu\'un vérin.',
    app: ['statique-fluides', 'module_1_cours', 'Cours : pression et force pressante'], av: [] },
  { id: 'relative', ref: '9.4', palier: 0, min: 15, nom: 'Distinguer pression absolue et pression relative ; connaître l\'expression de la pression relative en fonction des pressions absolue et atmosphérique',
    cours: 'page 1, « Pression absolue, relative et différentielle »', ex: ['relative'],
    q: 'Un pneu est gonflé à 2,5 bar (pression relative). La pression atmosphérique est 1,0 bar. Calcule la pression absolue. Laquelle des deux indique un manomètre de station-service ?',
    r: `${l('P<sub>rel</sub> = P<sub>abs</sub> − P<sub>atm</sub> donc P<sub>abs</sub> = P<sub>rel</sub> + P<sub>atm</sub>', 'P<sub>abs</sub> = 2,5 + 1,0', 'P<sub>abs</sub> = 3,5 bar')}Le manomètre indique la pression relative.`,
    pq: 'C\'est une définition et une formule du cours. Confondre les deux pressions fausse tout le calcul.',
    app: ['statique-fluides', 'module_2_cours', 'Cours : pression absolue et pression relative'], av: [] },
  { id: 'hydrostatique', ref: '9.5', palier: 0, min: 20, nom: 'Connaître le principe de l\'hydrostatique : expression de la pression en bas en fonction de la pression en haut, de la masse volumique et de la hauteur',
    cours: 'page 1, « Principe fondamental de l\'hydrostatique »', ex: ['liquide'],
    q: 'Calcule la pression à 5,0 m de profondeur dans l\'eau d\'un lac (P<sub>atm</sub> = 1,0 × 10<sup>5</sup> Pa ; ρ = 1000 kg·m<sup>−3</sup> ; g = 9,81 N·kg<sup>−1</sup>).',
    r: `${l('P<sub>bas</sub> = P<sub>haut</sub> + ρ × g × h', 'P<sub>bas</sub> = 1,0 × 10<sup>5</sup> + 1000 × 9,81 × 5,0', 'P<sub>bas</sub> = 1,5 × 10<sup>5</sup> Pa')}`,
    pq: 'C\'est la loi centrale du chapitre. Retiens que la pression augmente quand on descend.',
    app: ['statique-fluides', 'module_3a_cours', 'Cours : le principe fondamental de l\'hydrostatique'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'unites', ref: '9.2', palier: 1, min: 10, nom: 'Convertir Pa, hPa et bar',
    cours: 'page 1, « Unités »', ex: ['unites'],
    q: 'Convertis 2,5 bar en pascals, 1020 hPa en pascals, puis 3,0 × 10<sup>5</sup> Pa en bars. Convertis 20 cm<sup>2</sup> en m<sup>2</sup>.',
    r: `1 bar vaut 10<sup>5</sup> Pa et 1 hPa vaut 100 Pa.${l('2,5 bar = 2,5 × 10<sup>5</sup> Pa', '1020 hPa = 1,020 × 10<sup>5</sup> Pa', '3,0 × 10<sup>5</sup> Pa = 3,0 bar', '20 cm<sup>2</sup> = 20 × 10<sup>−4</sup> m<sup>2</sup> = 2,0 × 10<sup>−3</sup> m<sup>2</sup>')}`,
    pq: 'C\'est un geste de base : les formules ne marchent qu\'avec des pascals et des mètres carrés.',
    app: ['statique-fluides', 'module_1_questions', 'Questions : pression'], av: [] },
  { id: 'isoler', palier: 1, min: 25, nom: 'Isoler une force, une surface, une profondeur ou une masse volumique',
    cours: 'page 1, formules, et page 2, exemples', ex: ['force:questions c et d', 'profondeur'],
    q: 'Un appareil photo résiste à 3,0 bar. Calcule la profondeur maximale dans l\'eau (P<sub>atm</sub> = 1,0 × 10<sup>5</sup> Pa ; ρ = 1000 kg·m<sup>−3</sup> ; g = 9,81 N·kg<sup>−1</sup>).',
    r: `${l('P<sub>bas</sub> = P<sub>haut</sub> + ρ × g × h', `h = ${fr('P<sub>bas</sub> − P<sub>haut</sub>', 'ρ × g')}`, `h = ${fr('3,0 × 10<sup>5</sup> − 1,0 × 10<sup>5</sup>', '1000 × 9,81')}`, 'h = 20 m')}`,
    pq: 'C\'est un geste de base : on cherche plus souvent une profondeur ou une force qu\'une pression.',
    app: ['statique-fluides', 'module_3_questions', 'Questions : principe fondamental'], av: ['force', 'hydrostatique', 'unites'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'installation', ref: '9.6', palier: 2, min: 25, nom: 'Trouver une hauteur ou une pression dans une installation d\'eau',
    cours: 'page 2, « Exemples »', ex: ['chateau', 'profondeur:question b'],
    q: 'L\'eau arrive dans une maison à 3,0 bar. Calcule sa pression à l\'étage, 6,0 m plus haut (ρ = 1000 kg·m<sup>−3</sup> ; g = 9,81 N·kg<sup>−1</sup>).',
    r: `Le point haut est à l'étage.${l('P<sub>haut</sub> = P<sub>bas</sub> − ρ × g × h', 'P<sub>haut</sub> = 3,0 × 10<sup>5</sup> − 1000 × 9,81 × 6,0', 'P<sub>haut</sub> = 2,4 × 10<sup>5</sup> Pa, soit 2,4 bar')}`,
    pq: 'C\'est l\'application type du chapitre : un schéma avec le point haut et le point bas, puis la loi.',
    app: ['statique-fluides', 'module_3b_cours', 'Cours : la méthode du schéma'], av: ['isoler'] },
  { id: 'cric', palier: 2, min: 20, nom: 'Expliquer un cric hydraulique et calculer la force obtenue',
    cours: 'page 1, « Faire le lien entre pression et force »', ex: ['cric'],
    q: 'Dans un cric, on appuie avec 100 N sur un piston de 2,0 cm<sup>2</sup>. Le grand piston a une surface de 100 cm<sup>2</sup> et se trouve à la même altitude. Calcule la force obtenue.',
    r: `À la même altitude dans le même liquide, la pression est la même.${l(`${fr('F<sub>1</sub>', 'S<sub>1</sub>')} = ${fr('F<sub>2</sub>', 'S<sub>2</sub>')}`, `F<sub>2</sub> = 100 × ${fr('100', '2,0')}`, 'F<sub>2</sub> = 5,0 × 10<sup>3</sup> N')}`,
    pq: 'Il faut réunir les deux formules du chapitre dans une même situation.',
    app: ['statique-fluides', 'module_4_cours', 'Cours : presse, cric hydraulique et baromètre'], av: ['force', 'hydrostatique'] },
  { id: 'sujet-sous-marin', palier: 2, min: 40, nom: 'Traiter un sujet type bac : le sous-marin d\'exploration',
    cours: 'pages 1 et 2', ex: ['sous-marin'],
    q: 'Refais les questions 1, 3 et 6 de l\'{sous-marin} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la pression en pascals puis en bars, les deux forces sur le hublot, puis la profondeur maximale.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['statique-fluides', 'module_3_questions', 'Questions : principe fondamental'], av: ['isoler'] },
  { id: 'sujet-immeuble', palier: 2, min: 40, nom: 'Traiter un sujet type bac : alimenter un immeuble en eau',
    cours: 'pages 1 et 2', ex: ['immeuble'],
    q: 'Refais les questions 2, 4 et 6 de l\'{immeuble} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la pression au rez-de-chaussée, puis au 10<sup>e</sup> étage, la pression relative, et la hauteur maximale qui donne le dernier étage bien alimenté.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['statique-fluides', 'module_3b_cours', 'Cours : la méthode du schéma'], av: ['relative', 'installation'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-barrage', palier: 3, min: 45, nom: 'Traiter un sujet long : le barrage hydroélectrique',
    cours: 'pages 1 et 2, plus les chapitres 1, 3, 7 et 8', ex: ['barrage'],
    q: 'Refais les questions 2, 3 et 6 de l\'{barrage} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la force sur la vanne, la vitesse de l\'eau avec le théorème de l\'énergie cinétique, puis le couple à partir de la puissance.',
    pq: 'Ce sujet reprend aussi quatre autres chapitres : il suppose que tout le reste est solide.',
    app: null, av: ['isoler'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['force', 'relative', 'hydrostatique', 'unites', 'isoler', 'installation', 'sujet-barrage'];

PARCOURS.lancer({
  titre: 'Statique des fluides', chapitre: 'Physique, Tle STI2D, chapitre 9', numero: 9,
  cle: 'statique-fluides-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
