/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 8 : mouvements de rotation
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
  ['angulaire', 'Vitesse angulaire'],
  ['periode', 'Période de rotation'],
  ['convertir', 'Convertir tr/min et rad/s'],
  ['vitesse', 'Vitesse d\'un point'],
  ['moment', 'Moment d\'une force'],
  ['levier', 'Bras de levier'],
  ['couple', 'Couple de forces'],
  ['fonctionnement', 'Point de fonctionnement'],
  ['roue', 'Changer une roue'],
  ['lave-linge', 'Lave-linge'],
  ['tapis', 'Moteur d\'un tapis roulant'],
  ['eolienne', 'Éolienne terrestre']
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
  { id: 'angulaire', ref: '8.1', palier: 0, min: 15, nom: 'Connaître l\'expression de la vitesse angulaire en fonction de l\'angle et de la durée',
    cours: 'page 1, « Vitesse angulaire de rotation »', ex: ['angulaire:questions a et b', 'periode:questions a et b'],
    q: 'Une roue fait un tour complet en 0,50 s. Calcule sa vitesse angulaire, avec son unité.',
    r: `Un tour correspond à 2π radians.${l(`ω = ${fr('θ', 'Δt')}`, `ω = ${fr('2π', '0,50')}`, 'ω = 13 rad·s<sup>−1</sup>')}`,
    pq: 'C\'est une définition et une formule du cours : tout le chapitre s\'appuie dessus.',
    app: ['mouvements-rotation', 'module_1_cours', 'Cours : vitesse angulaire'], av: [] },
  { id: 'vitesse', ref: '8.3', palier: 0, min: 15, nom: 'Connaître l\'expression de la vitesse d\'un point en fonction du rayon et de la vitesse angulaire',
    cours: 'page 1, « Lien entre vitesse angulaire et vitesse »', ex: ['vitesse:questions a et b'],
    q: 'Une roue de 60 cm de diamètre tourne à 10 rad·s<sup>−1</sup>. Calcule la vitesse d\'un point du bord. Et celle d\'un point deux fois plus près de l\'axe ?',
    r: `Le rayon est la moitié du diamètre : 0,30 m.${l('v = R × ω', 'v = 0,30 × 10', 'v = 3,0 m·s<sup>−1</sup>')}Deux fois plus près de l'axe, la vitesse est deux fois plus petite : 1,5 m·s<sup>−1</sup>.`,
    pq: 'C\'est une formule du cours. Attention au piège du diamètre donné à la place du rayon.',
    app: ['mouvements-rotation', 'module_1_questions', 'Questions : vitesse angulaire'], av: ['angulaire'] },
  { id: 'moment', ref: '8.4', palier: 0, min: 20, nom: 'Connaître l\'expression du moment d\'une force en fonction de la force et du bras de levier',
    cours: 'page 1, « Moment d\'une force »', ex: ['moment:questions a et b', 'levier'],
    q: 'On appuie avec une force de 80 N au bout d\'une clé de 25 cm, perpendiculairement à la clé. Calcule le moment de la force. Qu\'est-ce que le bras de levier ?',
    r: `${l('M = F × d', 'M = 80 × 0,25', 'M = 20 N·m')}Le bras de levier est la distance entre l'axe de rotation et la droite qui porte la force.`,
    pq: 'C\'est une définition et une formule du cours. Le bras de levier est la seule difficulté.',
    app: ['mouvements-rotation', 'module_3a_cours', 'Cours : moment d\'une force'], av: [] },
  { id: 'couple', ref: '8.5', palier: 0, min: 15, nom: 'Connaître l\'expression du moment d\'un couple de forces en fonction de la force et de la distance entre les deux forces',
    cours: 'page 2, « Couple de forces »', ex: ['couple:questions a et c'],
    q: 'Qu\'est-ce qu\'un couple de forces ? Calcule le moment du couple pour deux forces de 30 N sur un volant de 40 cm de diamètre.',
    r: `Deux forces de même valeur, de même direction et de sens opposés.${l('M = F × D', 'M = 30 × 0,40', 'M = 12 N·m')}`,
    pq: 'C\'est une définition et une formule du cours, proche de celle du moment d\'une force.',
    app: ['mouvements-rotation', 'module_3b_cours', 'Cours : couple de forces'], av: ['moment'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'convertir', ref: '8.2', palier: 1, min: 15, nom: 'Convertir des tr/min en rad/s et inversement',
    cours: 'page 1, « Savoir convertir entre rad/s et tours/min »', ex: ['convertir'],
    q: 'Convertis 600 tr/min en rad·s<sup>−1</sup>, puis 50 rad·s<sup>−1</sup> en tr/min.',
    r: `Un tour vaut 2π rad et une minute vaut 60 s.${l(`${fr('600 × 2π', '60')} = 63 rad·s<sup>−1</sup>`, `${fr('50 × 60', '2π')} = 477 tr/min`)}`,
    pq: 'C\'est un geste de base : les moteurs sont donnés en tr/min, les formules demandent des rad·s<sup>−1</sup>.',
    app: ['mouvements-rotation', 'module_2_cours', 'Cours : convertir tr/min et rad/s'], av: ['angulaire'] },
  { id: 'isoler', palier: 1, min: 25, nom: 'Isoler un angle, une durée, une vitesse angulaire, une force ou une longueur',
    cours: 'pages 1 et 2, formules encadrées', ex: ['angulaire:questions c et d', 'periode:question c', 'vitesse:question c', 'moment:questions c et d', 'couple:question b'],
    q: 'Il faut un moment de 90 N·m pour serrer un écrou avec une clé de 30 cm. Calcule la force à exercer. Le bout d\'une pale de 20 m avance à 60 m·s<sup>−1</sup> : calcule la vitesse angulaire.',
    r: `${l(`M = F × d donc F = ${fr('M', 'd')}`, `F = ${fr('90', '0,30')}`, 'F = 300 N')}${l(`v = R × ω donc ω = ${fr('v', 'R')}`, `ω = ${fr('60', '20')}`, 'ω = 3,0 rad·s<sup>−1</sup>')}`,
    pq: 'C\'est un geste de base : presque tous les exercices demandent de retourner une formule.',
    app: ['mouvements-rotation', 'module_3_questions', 'Questions : moment et couple'], av: ['vitesse', 'moment', 'couple', 'convertir'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'roue', palier: 2, min: 20, nom: 'Choisir la façon la plus efficace d\'exercer une force pour faire tourner un objet',
    cours: 'page 1, « Moment d\'une force », et page 2, « Couple de forces »', ex: ['roue'],
    q: 'Pour débloquer un écrou, vaut-il mieux appuyer au milieu ou au bout de la clé ? En biais ou perpendiculairement ? Que gagne-t-on avec une clé en croix tenue à deux mains ?',
    r: 'Au bout et perpendiculairement : le bras de levier est le plus grand possible.<br>Avec une clé en croix, les deux mains forment un couple : les deux moments s\'ajoutent.',
    pq: 'Il faut comparer plusieurs situations avec les formules, une fois celles-ci connues.',
    app: ['mouvements-rotation', 'module_3a_cours', 'Cours : moment d\'une force'], av: ['moment', 'couple'] },
  { id: 'fonctionnement', ref: '8.6', palier: 2, min: 20, nom: 'Trouver le point de fonctionnement d\'un moteur sur sa caractéristique',
    cours: 'page 2, « Caractéristique d\'un moteur électrique et point de fonctionnement »', ex: ['fonctionnement'],
    q: 'On donne sur un même graphique le couple du moteur et le couple résistant de la charge. Où est le point de fonctionnement ? Que peut-on y lire ?',
    r: 'C\'est l\'intersection des deux courbes : le couple du moteur est égal au couple résistant.<br>On y lit la fréquence de rotation et le couple quand le moteur entraîne la charge à vitesse constante.',
    pq: 'C\'est une lecture de graphique, utile dans les sujets sur les moteurs une fois le couple compris.',
    app: ['mouvements-rotation', 'module_4_cours', 'Cours : caractéristique d\'un moteur'], av: ['couple'] },
  { id: 'sujet-lave-linge', palier: 2, min: 40, nom: 'Traiter un sujet type bac : le lave-linge',
    cours: 'pages 1 et 2', ex: ['lave-linge'],
    q: 'Refais les questions 1, 2 et 4 de l\'{lave-linge} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la conversion en rad·s<sup>−1</sup>, le rayon à la place du diamètre, puis la même vitesse de courroie pour les deux poulies.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['mouvements-rotation', 'module_2_questions', 'Questions : conversions'], av: ['isoler'] },
  { id: 'sujet-tapis', palier: 2, min: 40, nom: 'Traiter un sujet type bac : le moteur d\'un tapis roulant',
    cours: 'pages 1 et 2', ex: ['tapis'],
    q: 'Refais les questions 2, 3 et 5 de l\'{tapis} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la droite horizontale de la charge, la lecture à l\'intersection, la puissance avec la vitesse angulaire en rad·s<sup>−1</sup>, puis l\'effet du réducteur.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['mouvements-rotation', 'module_4_questions', 'Questions : caractéristiques'], av: ['convertir', 'vitesse', 'fonctionnement'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-eolienne', palier: 3, min: 45, nom: 'Traiter un sujet long : une éolienne terrestre',
    cours: 'pages 1 et 2, plus les chapitres 1, 3 et 4', ex: ['eolienne'],
    q: 'Refais les questions 1, 2 et 5 de l\'{eolienne} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la vitesse du bout des pales, la puissance à partir du couple, puis les pertes dans la ligne après le transformateur.',
    pq: 'Ce sujet reprend aussi les puissances électriques et le transport de l\'électricité : il suppose que tout le reste est solide.',
    app: null, av: ['isoler'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['angulaire', 'vitesse', 'moment', 'convertir', 'isoler', 'fonctionnement', 'sujet-eolienne'];

PARCOURS.lancer({
  titre: 'Mouvements de rotation', chapitre: 'Physique, Tle STI2D, chapitre 8', numero: 8,
  cle: 'mouvements-rotation-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
