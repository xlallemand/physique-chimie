/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 16 : acides et bases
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
  ['couples', 'Couples acide/base'],
  ['reactions', 'Réactions acide-base'],
  ['calculer-ph', 'Calculer un pH'],
  ['evolution', 'Évolution du pH'],
  ['quantite', 'Quantité de matière d\'ions'],
  ['pluies', 'Pluies acides et survie'],
  ['bouilloire', 'Détartrer une bouilloire'],
  ['ocean', 'L\'océan s\'acidifie'],
  ['piscine', 'Régler le pH d\'une piscine'],
  ['chauffe-eau', 'Entretenir un chauffe-eau']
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
  { id: 'definitions', ref: '16.1', palier: 0, min: 10, nom: 'Définir un acide et une base',
    cours: 'page 1, « Savoir définir un acide et une base »', ex: ['couples:questions a et b'],
    q: 'Définis un acide et une base. Donne la base conjuguée de HF et l\'acide conjugué de NH<sub>3</sub>.',
    r: 'Acide : espèce capable de libérer un proton H<sup>+</sup>. Base : espèce capable de capter un proton H<sup>+</sup>.<br>Base conjuguée de HF : F<sup>−</sup>.<br>Acide conjugué de NH<sub>3</sub> : NH<sub>4</sub><sup>+</sup>.',
    pq: 'Ce sont des définitions du cours. Tout le chapitre repose sur l\'échange d\'un proton.',
    app: ['acides-bases', 'module_1_cours', 'Cours : acides, bases et couples'], av: [] },
  { id: 'couple', ref: '16.2', palier: 0, min: 15, nom: 'Reconnaître un couple acide/base et écrire sa demi-équation',
    cours: 'page 1, « Savoir reconnaître un couple acide/base »', ex: ['couples:questions c et d', 'reactions:question d'],
    q: 'Écris la demi-équation du couple NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>. Quels sont les deux couples de la réaction HF + H<sub>2</sub>O → F<sup>−</sup> + H<sub>3</sub>O<sup>+</sup> ?',
    r: `${l('NH<sub>4</sub><sup>+</sup> = NH<sub>3</sub> + H<sup>+</sup>')}Les couples sont HF/F<sup>−</sup> et H<sub>3</sub>O<sup>+</sup>/H<sub>2</sub>O. L'acide s'écrit toujours en premier.`,
    pq: 'C\'est une connaissance du cours, nécessaire pour écrire une réaction.',
    app: ['acides-bases', 'module_1_questions', 'Questions : acides, bases et couples'], av: ['definitions'] },
  { id: 'ph', ref: '16.4', palier: 0, min: 15, nom: 'Connaître l\'expression du pH en fonction de la concentration en ions oxonium',
    cours: 'page 2, « Savoir calculer le pH d\'une solution »', ex: ['calculer-ph:questions a, b et d'],
    q: 'Calcule le pH d\'une solution où la concentration en ions oxonium est 2,0 × 10<sup>−3</sup> mol·L<sup>−1</sup>. Est-elle acide, neutre ou basique ?',
    r: `${l('pH = −log([H<sub>3</sub>O<sup>+</sup>])', 'pH = −log(2,0 × 10<sup>−3</sup>)', 'pH = 2,7')}Le pH est inférieur à 7 : la solution est acide.`,
    pq: 'C\'est une définition et une formule du cours, demandées souvent au bac.',
    app: ['acides-bases', 'module_3a_cours', 'Cours : mesure et définition du pH'], av: [] },
  { id: 'concentration', ref: '16.5', palier: 0, min: 10, nom: 'Connaître l\'expression de la concentration en ions oxonium en fonction du pH',
    cours: 'page 2, « Savoir calculer le pH d\'une solution »', ex: ['calculer-ph:question c'],
    q: 'Calcule la concentration en ions oxonium d\'un jus de fruit de pH 3,5.',
    r: `${l('[H<sub>3</sub>O<sup>+</sup>] = 10<sup>−pH</sup>', '[H<sub>3</sub>O<sup>+</sup>] = 10<sup>−3,5</sup>', '[H<sub>3</sub>O<sup>+</sup>] = 3,2 × 10<sup>−4</sup> mol·L<sup>−1</sup>')}`,
    pq: 'C\'est une formule du cours, demandée souvent au bac. Elle fait l\'inverse de la définition du pH.',
    app: ['acides-bases', 'module_3b_cours', 'Cours : du pH à la concentration'], av: ['ph'] },
  { id: 'evolution', ref: '16.6', palier: 0, min: 15, nom: 'Prévoir l\'évolution du pH (ajout d\'acide, de base, dilution) et connaître l\'échelle de pH',
    cours: 'page 2, « Savoir comment évolue le pH quand on dilue une solution »', ex: ['evolution', 'pluies:question d'],
    q: 'Comment évolue le pH si on ajoute un acide ? Une base ? Beaucoup d\'eau ? Si la concentration en ions oxonium est multipliée par 10, que fait le pH ?',
    r: 'Ajout d\'un acide : le pH diminue. Ajout d\'une base : le pH augmente. Dilution : le pH se rapproche de 7.<br>Si la concentration est multipliée par 10, le pH diminue de 1.',
    pq: 'C\'est une connaissance du cours, demandée souvent au bac. Attention, le pH et la concentration varient en sens inverse.',
    app: ['acides-bases', 'module_3c_cours', 'Cours : évolution du pH'], av: ['ph'] },
  { id: 'quantite', ref: '16.7', palier: 0, min: 15, nom: 'Connaître l\'expression d\'une quantité de matière d\'ions en fonction de la concentration et du volume',
    cours: 'pas dans ce cours : formule du chapitre 14, page 1', ex: ['quantite:questions a et d'],
    q: 'Calcule la quantité de matière d\'ions oxonium dans 500 mL d\'une solution à 0,010 mol·L<sup>−1</sup>.',
    r: `Le volume se met en litres.${l('n = c × V', 'n = 0,010 × 0,500', 'n = 5,0 × 10<sup>−3</sup> mol')}`,
    pq: 'C\'est une formule de base, déjà utilisée pour les combustions.',
    app: ['acides-bases', 'module_4_cours', 'Cours : quantités de matière'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'calculer', palier: 1, min: 20, nom: 'Enchaîner pH, concentration et quantité de matière d\'ions oxonium',
    cours: 'page 2, « Savoir calculer le pH d\'une solution »', ex: ['quantite:questions b et c', 'pluies:questions b et c'],
    q: 'Une piscine de 50 m<sup>3</sup> a un pH de 7,0. Calcule la concentration en ions oxonium, puis la quantité de matière de ces ions dans la piscine.',
    r: `1 m<sup>3</sup> vaut 1000 L.${l('[H<sub>3</sub>O<sup>+</sup>] = 10<sup>−7,0</sup> = 1,0 × 10<sup>−7</sup> mol·L<sup>−1</sup>', 'n = 1,0 × 10<sup>−7</sup> × 50 × 10<sup>3</sup>', 'n = 5,0 × 10<sup>−3</sup> mol')}`,
    pq: 'C\'est l\'enchaînement de base des sujets : passer d\'un pH mesuré à une quantité de matière.',
    app: ['acides-bases', 'module_4_questions', 'Questions : quantités de matière'], av: ['concentration', 'quantite'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'reaction', ref: '16.3', palier: 2, min: 25, nom: 'Écrire une réaction acide-base',
    cours: 'page 1, « Savoir écrire une réaction acido-basique »', ex: ['reactions', 'bouilloire:question b'],
    q: 'Écris l\'équation de la réaction entre l\'acide éthanoïque CH<sub>3</sub>COOH et l\'eau (couples CH<sub>3</sub>COOH/CH<sub>3</sub>COO<sup>−</sup> et H<sub>3</sub>O<sup>+</sup>/H<sub>2</sub>O).',
    r: `L'acide donne un proton à la base de l'autre couple.${l('CH<sub>3</sub>COOH → CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup>', 'H<sub>2</sub>O + H<sup>+</sup> → H<sub>3</sub>O<sup>+</sup>', 'CH<sub>3</sub>COOH + H<sub>2</sub>O → CH<sub>3</sub>COO<sup>−</sup> + H<sub>3</sub>O<sup>+</sup>')}`,
    pq: 'Les sujets le demandent, une fois qu\'on sait reconnaître les couples.',
    app: ['acides-bases', 'module_2_cours', 'Cours : réactions acido-basiques'], av: ['couple'] },
  { id: 'mesurer', ref: '16.8', palier: 2, min: 10, nom: 'Mesurer un pH',
    cours: 'TP « Acides bases »', ex: [],
    q: 'Cite deux moyens de mesurer un pH. Lequel est le plus précis ? Que faut-il faire avant de s\'en servir ?',
    r: 'Le papier pH donne une valeur approchée avec une couleur.<br>Le pH-mètre est plus précis. Avant la mesure, on l\'étalonne avec des solutions de pH connu, et on rince la sonde.',
    pq: 'Les sujets posent parfois une question d\'expérience : c\'est court, à revoir une fois les calculs acquis.',
    app: ['acides-bases', 'module_3a_cours', 'Cours : mesure et définition du pH'], av: ['ph'] },
  { id: 'sujet-ocean', palier: 2, min: 45, nom: 'Traiter un sujet type bac : l\'océan s\'acidifie',
    cours: 'pages 1 et 2', ex: ['ocean'],
    q: 'Refais les questions 2, 4 et 5 de l\'{ocean} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la réaction avec l\'eau, les trois concentrations, puis le pourcentage d\'augmentation.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['acides-bases', 'module_3_questions', 'Questions : le pH'], av: ['evolution', 'calculer', 'reaction', 'mesurer'] },
  { id: 'sujet-piscine', palier: 2, min: 45, nom: 'Traiter un sujet type bac : le pH d\'une piscine',
    cours: 'pages 1 et 2', ex: ['piscine'],
    q: 'Refais les questions 1, 2 et 3 de l\'{piscine} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la réaction avec l\'eau, les deux concentrations, puis les quantités de matière avec le volume en litres.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['acides-bases', 'module_4_questions', 'Questions : quantités de matière'], av: ['calculer', 'reaction'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'bouilloire', palier: 3, min: 20, nom: 'Calculer une masse consommée par un acide : détartrer une bouilloire',
    cours: 'page 1, plus le chapitre 14 (proportions)', ex: ['bouilloire'],
    q: 'CaCO<sub>3</sub> + 2 H<sub>3</sub>O<sup>+</sup> → CO<sub>2</sub> + 3 H<sub>2</sub>O + Ca<sup>2+</sup> : quelle masse de calcaire (M = 100 g·mol<sup>−1</sup>) élimine-t-on avec 0,40 mol d\'ions oxonium ?',
    r: `Il faut 2 ions oxonium pour un calcaire.${l(`n(CaCO<sub>3</sub>) = ${fr('0,40', '2')} = 0,20 mol`, 'm = 0,20 × 100', 'm = 20 g')}`,
    pq: 'Il faut réunir la réaction acide-base et les proportions vues avec les combustions.',
    app: ['acides-bases', 'module_5', 'Exercices du chapitre'], av: ['quantite', 'reaction'] },
  { id: 'sujet-chauffe-eau', palier: 3, min: 50, nom: 'Traiter un sujet long : entretenir un chauffe-eau',
    cours: 'page 2, plus les chapitres 1, 9, 11, 14 et 15', ex: ['chauffe-eau'],
    q: 'Refais les questions 1, 4 et 5 de l\'{chauffe-eau} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'énergie reçue par l\'eau, le pH de la solution de détartrage, puis le volume nécessaire avec les proportions de l\'équation.',
    pq: 'Ce sujet reprend cinq autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['bouilloire'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['definitions', 'ph', 'concentration', 'calculer', 'reaction', 'mesurer', 'sujet-chauffe-eau'];

PARCOURS.lancer({
  titre: 'Acides et bases', chapitre: 'Chimie, Tle STI2D, chapitre 16', numero: 16,
  cle: 'acides-bases-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
