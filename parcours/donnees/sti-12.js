/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 12 : radioactivité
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
  ['composition', 'Composition d\'un noyau'],
  ['types', 'Reconnaître le type de radioactivité'],
  ['completer', 'Compléter une équation'],
  ['activite', 'Activité'],
  ['demi-vie', 'Demi-vie'],
  ['loi', 'Loi de décroissance'],
  ['duree', 'Calculer une durée'],
  ['iridium', 'Iridium pour la radiographie industrielle'],
  ['pirogue', 'Dater une pirogue'],
  ['fluor', 'Fluor 18 et imagerie médicale'],
  ['sonde', 'Générateur d\'une sonde spatiale']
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
  { id: 'composition', ref: '12.1', palier: 0, min: 10, nom: 'Donner la composition d\'un noyau à partir de son symbole',
    cours: 'page 1, « Symbole d\'un noyau »', ex: ['composition'],
    q: `Donne la composition du noyau ${nuc('60', '27', 'Co')}. Qu'est-ce que deux isotopes ?`,
    r: `27 protons et 60 nucléons.${l('60 − 27 = 33 neutrons')}Deux isotopes ont le même nombre de protons, mais pas le même nombre de neutrons.`,
    pq: 'C\'est une connaissance de base : on ne peut pas écrire d\'équation nucléaire sans elle.',
    app: ['radioactivite', 'module_1_cours', 'Cours : noyau et radioactivité'], av: [] },
  { id: 'types', ref: '12.2', palier: 0, min: 15, nom: 'Connaître les types de radioactivité, la particule émise et le rayonnement γ',
    cours: 'page 1, « Les différents types de radioactivité »', ex: ['types'],
    q: 'Quelle particule est émise dans chaque type de radioactivité : α, β<sup>−</sup>, β<sup>+</sup> ? Donne son nom et son symbole. Qu\'est-ce que le rayonnement γ ?',
    r: `α : noyau d'hélium ${nuc('4', '2', 'He')}.<br>β<sup>−</sup> : électron ${nuc('0', '−1', 'e')}.<br>β<sup>+</sup> : positron ${nuc('0', '1', 'e')}.<br>γ : onde électromagnétique très énergétique, émise quand le noyau formé perd son excédent d'énergie.`,
    pq: 'C\'est une connaissance du cours, demandée souvent au bac. Les symboles servent dans toutes les équations.',
    app: ['radioactivite', 'module_2a_cours', 'Cours : les trois types de radioactivité'], av: ['composition'] },
  { id: 'naturelle', ref: '12.9', palier: 0, min: 5, nom: 'Distinguer radioactivité naturelle et artificielle',
    cours: 'page 1, « Distinguer la radioactivité naturelle de la radioactivité artificielle »', ex: [],
    q: 'Classe en radioactivité naturelle ou artificielle : l\'uranium des roches, le fluor 18 fabriqué pour l\'imagerie médicale, le carbone 14 de l\'air.',
    r: 'Naturelle : l\'uranium des roches et le carbone 14 de l\'air, présents dans la nature sans intervention humaine.<br>Artificielle : le fluor 18, fabriqué par l\'être humain.',
    pq: 'C\'est une connaissance du cours, courte et sans calcul.',
    app: ['radioactivite', 'module_1_cours', 'Cours : noyau et radioactivité'], av: [] },
  { id: 'activite', ref: '12.4', palier: 0, min: 15, nom: 'Définir l\'activité et la lire sur une courbe',
    cours: 'page 2, « Activité »', ex: ['activite'],
    q: 'Définis l\'activité d\'un échantillon et donne son unité. Un échantillon subit 1200 désintégrations en 1,0 min : calcule son activité.',
    r: `C'est le nombre moyen de désintégrations par seconde, en becquerels (Bq).${l(`A = ${fr('1200', '60')}`, 'A = 20 Bq')}`,
    pq: 'C\'est une définition du cours, demandée souvent au bac.',
    app: ['radioactivite', 'module_3_cours', 'Cours : activité d\'un échantillon'], av: [] },
  { id: 'demi-vie', ref: '12.5', palier: 0, min: 10, nom: 'Définir la demi-vie',
    cours: 'page 2, « Demi-vie d\'un échantillon radioactif »', ex: ['demi-vie:questions a et b'],
    q: 'Définis la demi-vie. Que reste-t-il d\'un échantillon au bout de 3 demi-vies ?',
    r: `C'est la durée au bout de laquelle le nombre de noyaux radioactifs est divisé par 2.${l('2 × 2 × 2 = 8')}Il reste un huitième des noyaux.`,
    pq: 'C\'est une définition du cours : les questions de graphique et de datation s\'appuient dessus.',
    app: ['radioactivite', 'module_4a_cours', 'Cours : la demi-vie'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'lire-demi-vie', ref: '12.6', palier: 1, min: 20, nom: 'Mesurer une demi-vie sur un graphique et l\'exploiter',
    cours: 'page 2, « Exploiter un graphique pour mesurer une demi-vie »', ex: ['demi-vie', 'fluor:questions 3 et 4'],
    q: 'Une courbe d\'activité part de 800 Bq. Quelle valeur cherches-tu sur l\'axe vertical pour lire la demi-vie ? La lecture donne 6,0 h : quelle est l\'activité au bout de 18 h ?',
    r: `On cherche la moitié de la valeur de départ : 400 Bq. On lit la date correspondante.${l(`${fr('18', '6,0')} = 3 demi-vies`, `A = ${fr('800', '2 × 2 × 2')}`, 'A = 100 Bq')}`,
    pq: 'C\'est un geste de base, toujours fait de la même façon et demandé très souvent au bac.',
    app: ['radioactivite', 'module_4b_cours', 'Cours : lire une demi-vie sur un graphique'], av: ['activite', 'demi-vie'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'equation', ref: '12.3', palier: 2, min: 25, nom: 'Écrire une équation de désintégration',
    cours: 'page 1, exemples du tableau', ex: ['completer', 'pirogue:question 2', 'fluor:question 1'],
    q: `Écris l'équation de désintégration du cobalt 60 ${nuc('60', '27', 'Co')}, radioactif β<sup>−</sup> (le nickel Ni a pour numéro 28). Quelles sont les deux lois utilisées ?`,
    r: `${l(`${nuc('60', '27', 'Co')} → ${nuc('60', '28', 'Ni')} + ${nuc('0', '−1', 'e')}`, '60 = 60 + 0', '27 = 28 − 1')}On conserve le nombre de nucléons (en haut) et le nombre de charges (en bas).`,
    pq: 'C\'est rare en question seule, mais les sujets sur la radioactivité commencent souvent ainsi.',
    app: ['radioactivite', 'module_2b_cours', 'Cours : équations de désintégration'], av: ['types'] },
  { id: 'loi', ref: '12.7', palier: 2, min: 20, nom: 'Utiliser la loi de décroissance radioactive',
    cours: 'page 2, « Décroissance exponentielle »', ex: ['loi'],
    q: 'Un échantillon contient au départ 4,0 × 10<sup>15</sup> noyaux, avec λ = 0,10 j<sup>−1</sup>. Combien en reste-t-il au bout de 5,0 jours ? Donnée : N(t) = N<sub>0</sub> × e<sup>−λt</sup>.',
    r: `${l('N = 4,0 × 10<sup>15</sup> × e<sup>−0,10 × 5,0</sup>', 'N = 4,0 × 10<sup>15</sup> × e<sup>−0,50</sup>', 'N = 2,4 × 10<sup>15</sup> noyaux')}λ et t doivent avoir des unités qui vont ensemble : ici j<sup>−1</sup> et jours.`,
    pq: 'Les sujets le demandent, avec l\'exponentielle vue en maths.',
    app: ['radioactivite', 'module_5a_cours', 'Cours : la loi de décroissance'], av: ['demi-vie'] },
  { id: 'duree', ref: '12.8', palier: 2, min: 25, nom: 'Calculer une durée avec la fonction ln (datation)',
    cours: 'page 2, « Pour calculer t quand on connaît N »', ex: ['duree', 'iridium:question c'],
    q: 'Il reste 50 % du carbone 14 d\'un os (λ = 1,21 × 10<sup>−4</sup> an<sup>−1</sup>). Calcule son âge. Donnée : N(t) = N<sub>0</sub> × e<sup>−λt</sup>.',
    r: `${l(`e<sup>−λt</sup> = ${fr('N', 'N<sub>0</sub>')}`, `−λ × t = ln(${fr('N', 'N<sub>0</sub>')})`, `t = −${fr('ln(0,50)', '1,21 × 10<sup>−4</sup>')}`, 't = 5,7 × 10<sup>3</sup> ans')}`,
    pq: 'C\'est la question de datation des sujets : elle demande d\'abord d\'être à l\'aise avec la loi.',
    app: ['radioactivite', 'module_5b_cours', 'Cours : isoler t avec ln'], av: ['loi'] },
  { id: 'sujet-pirogue', palier: 2, min: 40, nom: 'Traiter un sujet type bac : dater une pirogue',
    cours: 'pages 1 et 2', ex: ['pirogue'],
    q: 'Refais les questions 2, 3 et 6 de l\'{pirogue} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'équation avec les deux lois de conservation, l\'activité en désintégrations par seconde, puis l\'âge avec ln.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['radioactivite', 'module_5c_cours', 'Cours : calculer t'], av: ['composition', 'equation', 'duree'] },
  { id: 'sujet-fluor', palier: 2, min: 45, nom: 'Traiter un sujet type bac : le fluor 18 et l\'imagerie médicale',
    cours: 'pages 1 et 2', ex: ['fluor'],
    q: 'Refais les questions 1, 3 et 6 de l\'{fluor} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'équation, la lecture de la demi-vie, puis la durée d\'attente avec ln, convertie en heures.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['radioactivite', 'module_4_questions', 'Questions : la demi-vie'], av: ['lire-demi-vie', 'equation', 'duree'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'iridium', palier: 3, min: 20, nom: 'Relier l\'énergie d\'un photon γ, l\'activité et la durée d\'utilisation d\'une source',
    cours: 'page 1, « Rayonnement γ », et page 2, plus le chapitre 10', ex: ['iridium'],
    q: 'Calcule l\'énergie d\'un photon γ de longueur d\'onde 2,0 × 10<sup>−12</sup> m (h = 6,63 × 10<sup>−34</sup> J·s ; c = 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>).',
    r: `On trouve d'abord la fréquence.${l(`f = ${fr('c', 'λ')} = ${fr('3,00 × 10<sup>8</sup>', '2,0 × 10<sup>−12</sup>')} = 1,5 × 10<sup>20</sup> Hz`, 'E = h × f', 'E = 6,63 × 10<sup>−34</sup> × 1,5 × 10<sup>20</sup>', 'E = 9,9 × 10<sup>−14</sup> J')}`,
    pq: 'Il faut mélanger ce chapitre avec celui sur la lumière : cela demande d\'avoir du recul.',
    app: ['radioactivite', 'module_5_questions', 'Questions : décroissance exponentielle'], av: ['types', 'duree'] },
  { id: 'sujet-sonde', palier: 3, min: 45, nom: 'Traiter un sujet long : le générateur d\'une sonde spatiale',
    cours: 'pages 1 et 2, plus les chapitres 1, 2, 5 et 10', ex: ['sonde'],
    q: 'Refais les questions 1, 3 et 4 de l\'{sonde} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'équation d\'une désintégration α, la loi appliquée à une puissance, puis la durée de la mission avec ln.',
    pq: 'Ce sujet reprend aussi quatre autres chapitres : il suppose que tout le reste est solide.',
    app: null, av: ['equation', 'duree'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['composition', 'types', 'demi-vie', 'lire-demi-vie', 'loi', 'equation', 'sujet-sonde'];

PARCOURS.lancer({
  titre: 'Radioactivité', chapitre: 'Physique, Tle STI2D, chapitre 12', numero: 12,
  cle: 'radioactivite-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
