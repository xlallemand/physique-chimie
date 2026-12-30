/* ============================================================
   Parcours de travail, Tle spé, chapitre 22 : photons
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
  ['photon-frequence', 'Énergie d\'un photon – À partir de la fréquence'],
  ['photon-longueur', 'Énergie d\'un photon – À partir de la longueur d\'onde'],
  ['pointeur', 'Flux de photons – Un pointeur laser'],
  ['deux-sources', 'Flux de photons – Comparer deux sources'],
  ['observations', 'Effet photoélectrique – Interpréter les observations'],
  ['vrai-faux', 'Effet photoélectrique – Vrai ou faux'],
  ['seuil-frequence', 'Travail d\'extraction – Fréquence seuil'],
  ['seuil-longueur', 'Travail d\'extraction – Longueur d\'onde seuil'],
  ['uvc', 'Bilan d\'énergie – Énergie cinétique des électrons'],
  ['retrouver-metal', 'Bilan d\'énergie – Retrouver le métal'],
  ['lire-courbe', 'Courbe de l\'énergie cinétique – Lire le graphique'],
  ['droite', 'Courbe de l\'énergie cinétique – Modéliser une droite'],
  ['cellule-principe', 'Cellule photoélectrique – Principe'],
  ['cellule-courant', 'Cellule photoélectrique – Calculer un courant'],
  ['dispositifs', 'Interaction photon-matière – Reconnaître les dispositifs'],
  ['del', 'Interaction photon-matière – Une DEL et une photopile au silicium'],
  ['rendement-direct', 'Rendement d\'une photopile – Calcul direct'],
  ['rendement-courbe', 'Rendement d\'une photopile – Exploiter une caractéristique'],
  ['millikan', 'L\'expérience de Millikan'],
  ['projet', 'Un projet photovoltaïque'],
  ['nuit', 'Voir la nuit'],
  ['laser', 'Des électrons arrachés par un laser']
];

/* Écritures répétées */
const Wext = 'W<sub>ext</sub>', Ec = 'E<sub>c</sub>', nus = 'ν<sub>s</sub>', Eph = 'E<sub>photon</sub>';
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10
const h = n('h = 6,63 × 10<sup>−34</sup> J·s'), c = n('c = 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>'), eV = n('1 eV = 1,60 × 10<sup>−19</sup> J');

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
  { id: 'photon', ref: '22.1', palier: 0, min: 25, nom: 'Connaître le photon et l\'expression de son énergie en fonction de la fréquence ou de la longueur d\'onde',
    cours: 'page 2, I.3', ex: ['photon-frequence', 'photon-longueur'],
    q: `Donne la masse et la vitesse d'un photon dans le vide, puis l'expression de son énergie en fonction de la fréquence et en fonction de la longueur d'onde. Calcule l'énergie d'un photon de longueur d'onde 500 nm. Données : ${h} ; ${c}.`,
    r: 'Sa masse est nulle et il va à la vitesse de la lumière.' + l('E = h × ν', `E = ${fr('h × c', 'λ')}`) + l(`E = ${fr('6,63 × ' + p10('−34') + ' × 3,00 × ' + p10('8'), '500 × ' + p10('−9'))}`, `E = 3,98 × ${p10('−19')} J`),
    pq: 'C\'est la formule de base du chapitre : tous les autres calculs commencent par elle.',
    app: ['photons', 'module_1b_cours', 'Cours : interprétation d\'Einstein, le photon'], av: [] },
  { id: 'effet', ref: '22.3', palier: 0, min: 30, nom: 'Décrire et interpréter l\'effet photoélectrique',
    cours: 'pages 1 et 2, I.1 à I.3', ex: ['observations', 'vrai-faux'],
    q: 'Définis l\'effet photoélectrique. Que se passe-t-il si la fréquence de la lumière est trop faible ? Si on augmente l\'intensité de la lumière ? Comment Einstein l\'explique-t-il ?',
    r: 'C\'est l\'émission d\'électrons par un matériau sous l\'effet d\'un rayonnement électromagnétique.<br>Fréquence sous la fréquence seuil : aucun électron arraché, même avec une lumière intense.<br>Intensité plus grande, au-dessus du seuil : plus d\'électrons, mais à la même vitesse.<br>Einstein : la lumière est faite de photons. Un photon arrache un électron seulement si son énergie est suffisante.',
    pq: 'Le programme demande de le décrire et d\'expliquer son importance historique : c\'est du cours pur.',
    app: ['photons', 'module_1a_cours', 'Cours : l\'effet photoélectrique'], av: [] },
  { id: 'applications', ref: '22.7', palier: 0, min: 20, nom: 'Citer des applications de l\'interaction photon-matière',
    cours: 'page 2, II', ex: ['dispositifs', 'del'],
    q: 'Cite quatre applications de l\'interaction entre les photons et la matière. Pour chacune, dis si des photons sont absorbés ou émis.',
    r: 'Cellule photovoltaïque : absorbe des photons, donne de l\'énergie électrique.<br>Photorésistance ou autre capteur de lumière : absorbe des photons.<br>Diode électroluminescente : émet des photons.<br>Spectroscopie UV-visible ou infrarouge : l\'échantillon absorbe des photons.',
    pq: 'C\'est une liste du cours, courte à apprendre, qui rapporte des points sans calcul.',
    app: ['photons', 'module_2b_cours', 'Cours : capteurs, cellule photovoltaïque et dualité'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'electronvolt', palier: 1, min: 15, nom: 'Convertir une énergie en électronvolts et une longueur d\'onde en mètres',
    cours: 'page 2, I.4', ex: ['photon-frequence:question 2', 'photon-longueur:questions 1 et 3'],
    q: `Convertis ${n('4,80 × ' + p10('−19') + ' J')} en électronvolts, puis 2,0 eV en joules. Donnée : ${eV}.`,
    r: l(`${fr('4,80 × ' + p10('−19'), '1,60 × ' + p10('−19'))} = 3,00 eV`, `2,0 × 1,60 × ${p10('−19')} = 3,2 × ${p10('−19')} J`) + 'Pour aller en électronvolts, on divise. Pour aller en joules, on multiplie.',
    pq: 'Presque tous les énoncés mélangent les deux unités : une erreur ici fausse tout le reste.',
    app: ['photons', 'module_1_questions', 'Questions : photons et effet photoélectrique'], av: ['photon'] },
  { id: 'puissance-energie', palier: 1, min: 15, nom: 'Relier puissance, énergie et durée, et calculer une puissance lumineuse reçue',
    cours: 'page 2, II', ex: ['pointeur:question 2', 'rendement-direct:questions 1 et 2'],
    q: `Quelle énergie une lampe de 5,0 W fournit-elle en 2,0 min ? Quelle puissance lumineuse reçoit un panneau de ${n('2,0 m²')} sous un éclairement de ${n('600 W·m<sup>−2</sup>')} ?`,
    r: l('E = P × Δt', 'E = 5,0 × 120', `E = 6,0 × ${p10('2')} J`) + l('P<sub>reçue</sub> = éclairement × surface', 'P<sub>reçue</sub> = 600 × 2,0', `P<sub>reçue</sub> = 1,2 × ${p10('3')} W`),
    pq: 'Ce geste de première sert à la fois pour compter des photons et pour calculer un rendement.',
    app: ['photons', 'module_2_questions', 'Questions : applications de l\'interaction photon-matière'], av: [] },

  /* ---------- Réussir au bac ---------- */
  { id: 'rendement', ref: '22.8', palier: 2, min: 35, nom: 'Calculer le rendement d\'une cellule photovoltaïque',
    cours: 'page 2, II', ex: ['rendement-direct', 'rendement-courbe'],
    q: `Définis le rendement d'une cellule photovoltaïque. Une cellule de ${n('100 cm²')} reçoit ${n('1000 W·m<sup>−2</sup>')} et fournit 3,0 A sous 0,50 V : calcule son rendement.`,
    r: l(`η = ${fr('P<sub>électrique produite</sub>', 'P<sub>lumineuse reçue</sub>')}`) + l(`S = 100 cm² = 1,00 × ${p10('−2')} m²`, `P<sub>reçue</sub> = 1000 × 1,00 × ${p10('−2')} = 10,0 W`, 'P<sub>élec</sub> = U × I = 0,50 × 3,0 = 1,5 W') + l(`η = ${fr('1,5', '10,0')}`, 'η = 0,15, soit 15 %'),
    pq: 'C\'est la question la plus fréquente du chapitre dans les sujets, souvent avec une courbe à lire.',
    app: ['photons', 'module_2b_cours', 'Cours : capteurs, cellule photovoltaïque et dualité'], av: ['puissance-energie'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'extraction', ref: '22.4', palier: 3, min: 30, nom: 'Utiliser le travail d\'extraction (fréquence ou longueur d\'onde seuil)',
    cours: 'page 2, I.4', ex: ['seuil-frequence', 'seuil-longueur'],
    q: `Qu'est-ce que le travail d'extraction ? Celui d'un métal vaut ${n('3,2 × ' + p10('−19') + ' J')} : calcule sa fréquence seuil. Donnée : ${h}.`,
    r: 'C\'est l\'énergie minimale pour arracher un électron au métal.' + l(`${Wext} = h × ${nus}`, `${nus} = ${fr(Wext, 'h')}`, `${nus} = ${fr('3,2 × ' + p10('−19'), '6,63 × ' + p10('−34'))}`, `${nus} = 4,8 × ${p10('14')} Hz`),
    pq: 'Les calculs sur l\'effet photoélectrique sont encore rares dans les sujets. C\'est la première marche avant le bilan d\'énergie.',
    app: ['photons', 'module_1_simulation', 'Simulateur : l\'effet photoélectrique'], av: ['effet', 'electronvolt'] },
  { id: 'bilan', ref: '22.5', palier: 3, min: 50, nom: 'Établir le bilan d\'énergie et calculer l\'énergie cinétique des électrons',
    cours: 'page 2, I.4', ex: ['uvc', 'retrouver-metal', 'lire-courbe', 'droite'],
    q: `Fais le bilan d'énergie quand un photon arrache un électron, puis exprime l'énergie cinétique de l'électron en fonction de la fréquence. Un photon de 5,0 eV arrive sur un métal de travail d'extraction 2,3 eV : calcule la vitesse de l'électron. Données : ${n('m = 9,11 × ' + p10('−31') + ' kg')} ; ${eV}.`,
    r: 'L\'énergie du photon sert à arracher l\'électron, et le reste devient son énergie cinétique :' + l(`${Eph} = ${Wext} + ${Ec}`, `${Ec} = h × ν − ${Wext}`) + l(`${Ec} = 5,0 − 2,3 = 2,7 eV`, `${Ec} = 4,3 × ${p10('−19')} J`) + l(`v = √(${fr('2 × ' + Ec, 'm')})`, `v = 9,7 × ${p10('5')} m·s<sup>−1</sup>`),
    pq: 'Le programme demande de savoir l\'établir, mais les sujets le font rarement : à travailler après l\'énergie du photon.',
    app: ['photons', 'module_1c_cours', 'Cours : travail d\'extraction et bilan énergétique'], av: ['photon', 'extraction'] },
  { id: 'flux-photons', ref: '22.2', palier: 3, min: 30, nom: 'Relier puissance lumineuse et nombre de photons',
    cours: 'page 2, I.3', ex: ['pointeur', 'deux-sources'],
    q: `Un laser de 2,0 mW émet des photons d'énergie ${n('4,0 × ' + p10('−19') + ' J')}. Combien en émet-il par seconde ?`,
    r: l(`Énergie émise en 1 s : 2,0 × ${p10('−3')} × 1,0 = 2,0 × ${p10('−3')} J`) + 'On divise par l\'énergie d\'un photon :' + l(`N = ${fr('2,0 × ' + p10('−3'), '4,0 × ' + p10('−19'))}`, `N = 5,0 × ${p10('15')} photons`),
    pq: 'Le calcul est court mais il n\'est pas encore tombé : on le garde pour après.',
    app: ['photons', 'module_1_questions', 'Questions : photons et effet photoélectrique'], av: ['photon', 'puissance-energie'] },
  { id: 'cellule', ref: '22.6', palier: 3, min: 35, nom: 'Expliquer le fonctionnement d\'une cellule photoélectrique',
    cours: 'page 2, II', ex: ['cellule-principe', 'cellule-courant'],
    q: 'Explique pourquoi un courant circule quand on éclaire une cellule photoélectrique. Que devient l\'intensité si l\'éclairement augmente ?',
    r: 'La lumière arrache des électrons à une plaque de métal, si sa fréquence dépasse la fréquence seuil.<br>Le collecteur, relié à la borne positive, attire ces électrons : un courant circule.<br>Plus l\'éclairement est grand, plus il y a de photons par seconde, donc d\'électrons arrachés : l\'intensité augmente.',
    pq: 'Le programme le demande, mais il n\'est pas encore tombé dans les sujets. Il faut avoir compris l\'effet photoélectrique.',
    app: ['photons', 'module_2_questions', 'Questions : applications de l\'interaction photon-matière'], av: ['effet', 'extraction', 'flux-photons'] },
  { id: 'sujet-projet', palier: 3, min: 55, nom: 'Traiter un sujet type bac : un projet photovoltaïque',
    cours: 'partie II', ex: ['projet'],
    q: 'Refais les questions 3, 6, 10 et 12 de l\'{projet} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la longueur d\'onde maximale absorbée, le rendement du panneau, l\'énergie disponible en un an, puis la durée de rentabilisation.',
    pq: 'C\'est le plus accessible des quatre sujets : commence par lui. Il compare aussi les deux sortes de cellules, d\'où sa place dans ce palier.',
    app: ['photons', 'module_3', 'Exercices guidés'], av: ['applications', 'rendement', 'flux-photons', 'cellule'] },
  { id: 'sujet-millikan', palier: 3, min: 60, nom: 'Traiter un sujet type bac : l\'expérience de Millikan',
    cours: 'partie I', ex: ['millikan'],
    q: 'Refais les questions 2, 6, 10 et 12 de l\'{millikan} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : les deux observations, le théorème de l\'énergie cinétique, la constante de Planck trouvée avec le graphique, puis le métal identifié.',
    pq: 'Il demande d\'exploiter une droite et une incertitude, en plus du bilan d\'énergie.',
    app: null, av: ['effet', 'bilan'] },
  { id: 'sujet-nuit', palier: 3, min: 60, nom: 'Traiter un sujet type bac : voir la nuit',
    cours: 'tout le chapitre', ex: ['nuit'],
    q: 'Refais les questions 2, 6, 7 et 12 de l\'{nuit} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la longueur d\'onde seuil, la vitesse des électrons, le nombre d\'électrons par seconde, puis le gain de l\'appareil.',
    pq: 'Il réunit tout le chapitre dans un appareil nouveau : à faire quand le reste est solide.',
    app: null, av: ['applications', 'bilan', 'flux-photons', 'cellule'] },
  { id: 'sujet-laser', palier: 3, min: 60, nom: 'Traiter un sujet long sur plusieurs chapitres : des électrons arrachés par un laser',
    cours: 'partie I, plus mouvement dans un champ, diffraction, interférences et radioactivité', ex: ['laser'],
    q: 'Refais les questions 2, 6, 9 et 13 de l\'{laser} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'énergie cinétique des électrons, l\'équation de la trajectoire, la largeur de la tache centrale, puis la constante radioactive.',
    pq: 'Ce sujet demande aussi trois autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['bilan', 'flux-photons'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'photon', 'effet', 'applications',
  'electronvolt', 'puissance-energie',
  'rendement',
  'extraction', 'bilan', 'flux-photons'
];

PARCOURS.lancer({
  titre: 'Photons', chapitre: 'Physique, Tle spé, chapitre 22', numero: 22,
  cle: 'photons-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
