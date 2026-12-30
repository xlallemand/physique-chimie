/* ============================================================
   Parcours de travail, Tle spé, chapitre 11 : ondes sonores et effet Doppler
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
  ['orage', 'Retard et célérité – L\'orage et le train'],
  ['salve', 'Retard et célérité – Salve d\'ultrasons'],
  ['deux-graphiques', 'Période et longueur d\'onde – Deux graphiques'],
  ['oscillogramme', 'Période et longueur d\'onde – Oscillogramme'],
  ['calculs-onde', 'Relation c = λf – Calculs directs'],
  ['changement-milieu', 'Relation c = λf – Changement de milieu'],
  ['puissance-surface', 'Intensité sonore – Puissance et surface'],
  ['toutes-directions', 'Intensité sonore – Source qui émet dans toutes les directions'],
  ['niveau', 'Niveau sonore – Passer de I à L'],
  ['exposition', 'Niveau sonore – Durée d\'exposition'],
  ['saxophones', 'Addition de sons – Saxophones'],
  ['sources-differentes', 'Addition de sons – Sources différentes'],
  ['doubler-distance', 'Atténuation géométrique – Doubler la distance'],
  ['corne', 'Atténuation géométrique – Corne de brume'],
  ['vitrage', 'Atténuation par absorption – Mur et vitrage'],
  ['bouchons', 'Atténuation par absorption – Bouchons d\'oreilles'],
  ['fronts', 'Effet Doppler – Interpréter des fronts d\'onde'],
  ['signe', 'Effet Doppler – Signe du décalage'],
  ['demonstration', 'Décalage Doppler – Démonstration'],
  ['klaxon', 'Décalage Doppler – Klaxon et ambulance'],
  ['radar', 'Effet Doppler et ondes électromagnétiques – Radar routier'],
  ['etoile', 'Effet Doppler et ondes électromagnétiques – Vitesse d\'une étoile'],
  ['concert', 'Concert en plein air'],
  ['chauve-souris', 'L\'écholocation des chauves-souris'],
  ['exoplanete', 'Détecter une exoplanète'],
  ['fusee', 'La fusée au vinaigre']
];

/* Écritures répétées */
const I0 = 'I<sub>0</sub>', fE = 'f<sub>E</sub>', fR = 'f<sub>R</sub>', vE = 'v<sub>E</sub>', TE = 'T<sub>E</sub>', TR = 'T<sub>R</sub>';
const ms = 'm·s<sup>−1</sup>', Wm = 'W·m<sup>−2</sup>';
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
  { id: 'definir-onde', ref: '11.1', palier: 0, min: 15, nom: 'Définir une onde, la période temporelle et la période spatiale, et les mesurer',
    cours: 'page 1, I.1 et I.2, et page 2, II', ex: ['deux-graphiques'],
    q: 'Qu\'est-ce qu\'une onde progressive ? Définis la période et la longueur d\'onde, avec leurs unités. Sur quel graphique mesure-t-on chacune ?',
    r: 'C\'est la propagation d\'une perturbation, avec transport d\'énergie mais sans transport de matière.<br>La période T, en secondes, est la plus petite durée au bout de laquelle le signal se répète. On la mesure sur un graphique en fonction du temps.<br>La longueur d\'onde λ, en mètres, est la plus petite distance entre deux points en phase. On la mesure sur un graphique en fonction de la distance.',
    pq: 'Ce sont les définitions de départ. Confondre les deux périodes fait perdre toutes les questions suivantes.',
    app: ['ondes-doppler', 'module_1b_cours', 'Cours : ondes sinusoïdales'], av: [] },
  { id: 'celerite', ref: '11.2', palier: 0, min: 20, nom: 'Calculer une célérité ou un retard',
    cours: 'page 1, I.3', ex: ['orage', 'salve'],
    q: `Un cri est émis à 510 m d'un mur. La célérité du son est de ${n('340 ' + ms)}. Au bout de combien de temps la personne qui crie entend-elle l'écho ?`,
    r: l(`v = ${fr('d', 'τ')} donc τ = ${fr('d', 'v')}`, 'd = 2 × 510 = 1020 m (aller et retour)', `τ = ${fr('1020', '340')}`, 'τ = 3,00 s'),
    pq: 'C\'est une formule du cours, valable pour toutes les ondes. Elle sert aussi à démontrer le décalage Doppler.',
    app: ['ondes-doppler', 'module_1a_cours', 'Cours : ondes et célérité'], av: [] },
  { id: 'longueur-onde', ref: '11.3', palier: 0, min: 20, nom: 'Relier longueur d\'onde, célérité et fréquence (ou période)',
    cours: 'page 3, II.2.c et II.3', ex: ['calculs-onde', 'changement-milieu'],
    q: `Exprime la célérité en fonction de la longueur d'onde et de la période, puis en fonction de la longueur d'onde et de la fréquence. Calcule la longueur d'onde d'un son de 850 Hz dans l'air ${n('(340 ' + ms + ')')}. Que devient la fréquence si le son passe dans l'eau ?`,
    r: l(`c = ${fr('λ', 'T')}`, 'c = λ × f', `λ = ${fr('340', '850')}`, 'λ = 0,400 m') + 'La fréquence ne change pas : elle est imposée par la source. Ce sont la célérité et la longueur d\'onde qui changent.',
    pq: 'C\'est une formule du cours, et tu la retrouves en diffraction, en interférences et avec les photons.',
    app: ['ondes-doppler', 'module_1b_cours', 'Cours : ondes sinusoïdales'], av: ['definir-onde'] },
  { id: 'intensite', ref: '11.4', palier: 0, min: 20, nom: 'Connaître l\'expression de l\'intensité sonore en fonction de la puissance et de la surface',
    cours: 'page 4, III.2.a', ex: ['puissance-surface', 'toutes-directions'],
    q: `Donne l'expression de l'intensité sonore en fonction de la puissance et de la surface, avec les unités. Calcule-la pour une source de 1,0 W, à 2,0 m, qui émet dans toutes les directions ${n('(surface d\'une sphère : 4πd<sup>2</sup>)')}.`,
    r: l(`I = ${fr('P', 'S')}`, `S = 4π × 2,0<sup>2</sup> = 50 m<sup>2</sup>`, `I = ${fr('1,0', '50')}`, `I = 2,0 × ${p10('−2')} ${Wm}`) + `P est en watts (W), S en mètres carrés (m<sup>2</sup>), I en ${Wm}.`,
    pq: 'C\'est une définition du cours. Tous les calculs de niveau sonore et d\'atténuation partent de l\'intensité.',
    app: ['ondes-doppler', 'module_2a_cours', 'Cours : intensité sonore'], av: [] },
  { id: 'niveau-sonore', ref: '11.5', palier: 0, min: 25, nom: 'Passer de l\'intensité sonore au niveau sonore et inversement',
    cours: 'page 4, III.2.b', ex: ['niveau'],
    q: `Calcule le niveau sonore pour une intensité de ${n('2,0 × ' + p10('−5') + ' ' + Wm)}. Calcule ensuite l'intensité sonore d'un son de 70 dB.`,
    r: l(`L = 10 × log(${fr('I', I0)})`, `L = 10 × log(${fr('2,0 × ' + p10('−5'), '1,0 × ' + p10('−12'))})`, 'L = 73 dB') + l(`I = ${I0} × 10<sup>L/10</sup>`, `I = 1,0 × ${p10('−12')} × ${p10('7,0')}`, `I = 1,0 × ${p10('−5')} ${Wm}`),
    pq: 'C\'est une formule du cours, à savoir utiliser dans les deux sens. Presque tous les calculs sur le son passent par elle.',
    app: ['ondes-doppler', 'module_2b_cours', 'Cours : niveau sonore'], av: ['intensite'] },
  { id: 'doppler', ref: '11.8', palier: 0, min: 20, nom: 'Décrire et interpréter l\'effet Doppler',
    cours: 'page 6, IV.1', ex: ['fronts', 'signe'],
    q: 'Une ambulance passe devant toi, sirène allumée. Qu\'entends-tu quand elle approche ? Quand elle s\'éloigne ? Explique avec la longueur d\'onde. Quel est le signe du décalage Doppler dans chaque cas ?',
    r: `Elle approche : les fronts d'onde sont resserrés, la longueur d'onde reçue est plus petite, donc la fréquence est plus grande. Le son est plus aigu.` + l(`Δf = ${fR} − ${fE} > 0`) + `Elle s'éloigne : les fronts d'onde sont plus écartés, la fréquence reçue est plus petite. Le son est plus grave.` + l('Δf < 0'),
    pq: 'C\'est une définition du cours. Il faut savoir dire si la fréquence augmente ou diminue avant de faire un calcul.',
    app: ['ondes-doppler', 'module_3a_cours', 'Cours : l\'effet Doppler'], av: ['longueur-onde'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'mesurer-periode', palier: 1, min: 15, nom: 'Mesurer une période ou une longueur d\'onde avec précision',
    cours: 'page 2, II.1 et II.2', ex: ['oscillogramme'],
    q: 'Sur un écran réglé à 0,50 ms par division, 5 périodes occupent 8,0 divisions. Calcule la période, puis la fréquence. Pourquoi mesurer plusieurs périodes ?',
    r: l('5T = 8,0 × 0,50 = 4,0 ms', 'T = 0,80 ms', `f = ${fr('1', 'T')} = ${fr('1', '0,80 × ' + p10('−3'))}`, `f = 1,3 × ${p10('3')} Hz`) + 'L\'erreur de lecture est divisée par le nombre de périodes : la mesure est plus précise.',
    pq: 'C\'est un geste de base : la fréquence et la célérité se calculent à partir de cette mesure.',
    app: ['ondes-doppler', 'module_1_questions', 'Questions : ondes et célérité'], av: ['definir-onde', 'longueur-onde'] },
  { id: 'trois-decibels', palier: 1, min: 20, nom: 'Montrer de combien augmente le niveau sonore quand l\'intensité double',
    cours: 'page 4, III.2.c', ex: ['exposition'],
    q: 'L\'intensité sonore est multipliée par 2. Montre par un calcul de combien de décibels augmente le niveau sonore.',
    r: l(`L′ = 10 × log(${fr('2I', I0)})`, `L′ = 10 × log 2 + 10 × log(${fr('I', I0)})`, 'L′ = 3 + L') + 'Le niveau sonore augmente de 3 dB, quel que soit le niveau de départ.',
    pq: 'Le cours demande cette justification. La même propriété du logarithme sert pour l\'addition des sons et pour l\'atténuation.',
    app: ['ondes-doppler', 'module_2_questions', 'Questions : intensité et niveau sonore'], av: ['niveau-sonore'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'attenuation-geometrique', ref: '11.7', refAvec: 'les deux atténuations sont comptées ensemble', palier: 2, min: 30, nom: 'Définir et calculer une atténuation géométrique',
    cours: 'page 5, III.3.a (exemple 2 à savoir refaire)', ex: ['doubler-distance', 'corne'],
    q: 'Définis l\'atténuation géométrique. Une source émet dans toutes les directions : montre par un calcul combien vaut l\'atténuation quand la distance à la source double.',
    r: 'C\'est la diminution du niveau sonore quand on s\'éloigne de la source.' + l('A = L<sub>proche</sub> − L<sub>éloigné</sub>', `A = 10 × log(${fr('I<sub>proche</sub>', 'I<sub>éloigné</sub>')})`) + 'Si la distance double, la surface est multipliée par 4 et l\'intensité est divisée par 4.' + l('A = 10 × log 4', 'A = 6 dB'),
    pq: 'Les sujets le demandent, mais il faut d\'abord savoir calculer une intensité et un niveau sonore.',
    app: ['ondes-doppler', 'module_2d_cours', 'Cours : atténuation'], av: ['intensite', 'niveau-sonore'] },
  { id: 'attenuation-absorption', ref: '11.7', refAvec: 'les deux atténuations sont comptées ensemble', palier: 2, min: 25, nom: 'Définir et calculer une atténuation par absorption',
    cours: 'page 6, III.3.b', ex: ['vitrage', 'bouchons'],
    q: 'Un mur a une atténuation par absorption de 30 dB. Le niveau sonore dehors est de 75 dB. Calcule le niveau dans la pièce. Quelle fraction de l\'intensité sonore traverse le mur ?',
    r: l('A = L<sub>incident</sub> − L<sub>transmis</sub>', 'L<sub>transmis</sub> = 75 − 30 = 45 dB') + l(`10 × log(${fr('I<sub>incident</sub>', 'I<sub>transmis</sub>')}) = 30`, `${fr('I<sub>incident</sub>', 'I<sub>transmis</sub>')} = ${p10('3')}`) + 'Le mur laisse passer un millième de l\'intensité sonore.',
    pq: 'Les sujets le demandent, une fois le niveau sonore acquis : c\'est une différence de deux niveaux.',
    app: ['ondes-doppler', 'module_2d_cours', 'Cours : atténuation'], av: ['niveau-sonore'] },
  { id: 'exploiter-doppler', ref: '11.10', palier: 2, min: 40, nom: 'Exploiter le décalage Doppler (son, radar, étoile)',
    cours: 'page 7, IV.2.b, et page 8, IV.3', ex: ['klaxon', 'radar', 'etoile'],
    q: `Une voiture klaxonne à 400 Hz. Un piéton immobile entend 425 Hz. S'approche-t-elle ? Calcule sa vitesse. Donnée : ${n(fR + ' = ' + fE + ' × ' + fr('c', 'c − ' + vE))} pour un émetteur qui s'approche, avec ${n('c = 340 ' + ms)}.`,
    r: `La fréquence reçue est plus grande : la voiture s'approche.` + l(`${fR} × (c − ${vE}) = ${fE} × c`, `${vE} = c × (1 − ${fr(fE, fR)})`, `${vE} = 340 × (1 − ${fr('400', '425')})`, `${vE} = 20,0 ${ms}`),
    pq: 'Les sujets donnent la relation ou la font établir : il faut surtout savoir isoler la vitesse et conclure.',
    app: ['ondes-doppler', 'module_3c_cours', 'Cours : vitesse de l\'émetteur'], av: ['doppler'] },
  { id: 'sujet-chauve-souris', palier: 2, min: 45, nom: 'Traiter un sujet type bac : l\'écholocation des chauves-souris',
    cours: 'parties I à IV', ex: ['chauve-souris'],
    q: 'Refais les questions 4, 7 et 10 de l\'{chauve-souris} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'aller et le retour de l\'écho, l\'intensité divisée par le carré du rapport des distances, puis la vitesse isolée dans la relation donnée.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis. Sa question 9 est une démonstration plus difficile.',
    app: ['ondes-doppler', 'module_4', 'Exercices guidés'], av: ['celerite', 'mesurer-periode', 'attenuation-geometrique', 'exploiter-doppler'] },
  { id: 'sujet-concert', palier: 2, min: 45, nom: 'Traiter un sujet type bac : un concert en plein air',
    cours: 'parties I à IV', ex: ['concert'],
    q: 'Refais les questions 4, 6, 7 et 10 de l\'{concert} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'intensité sur une demi-sphère, la distance trouvée à partir d\'un niveau, l\'atténuation géométrique, puis la vitesse du camion qui s\'éloigne.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis. Sa question 5 demande d\'additionner des sons, au palier suivant.',
    app: null, av: ['celerite', 'attenuation-geometrique', 'attenuation-absorption', 'exploiter-doppler'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'additionner', ref: '11.6', palier: 3, min: 25, nom: 'Trouver le niveau sonore de plusieurs sources',
    cours: 'page 5, III.2.d', ex: ['saxophones', 'sources-differentes'],
    q: 'Une trompette seule produit 70 dB. Quel est le niveau sonore de 5 trompettes identiques au même endroit ? Quelle est l\'erreur à ne pas faire ?',
    r: 'On additionne les intensités, jamais les niveaux sonores.' + l(`I = 5 × I<sub>1</sub>`, `L = 10 × log(${fr('5 × I<sub>1</sub>', I0)})`, 'L = 10 × log 5 + 70', 'L = 77 dB'),
    pq: 'C\'est assez rare dans les sujets et rien d\'autre ne s\'appuie dessus : à garder pour quand le niveau sonore est acquis.',
    app: ['ondes-doppler', 'module_2c_cours', 'Cours : plusieurs sources'], av: ['niveau-sonore', 'trois-decibels'] },
  { id: 'etablir-doppler', ref: '11.9', palier: 3, min: 35, nom: 'Établir l\'expression du décalage Doppler',
    cours: 'page 6, IV.2.a', ex: ['demonstration'],
    q: `Un émetteur s'approche à la vitesse ${vE} d'un récepteur fixe. Établis la relation entre la période reçue et la période émise, puis entre les fréquences.`,
    r: 'Au départ, l\'émetteur est à la distance d. Le premier front d\'onde arrive à la date :' + l(`t<sub>1</sub> = ${fr('d', 'c')}`) + `Le deuxième part à la date ${TE}, d'une distance plus courte. Il arrive à la date :` + l(`t<sub>3</sub> = ${TE} + ${fr(`d − ${vE} × ${TE}`, 'c')}`) + l(`${TR} = t<sub>3</sub> − t<sub>1</sub>`, `${TR} = ${TE} × (1 − ${fr(vE, 'c')})`, `${fR} = ${fE} × ${fr('c', 'c − ' + vE)}`),
    pq: 'C\'est la démonstration la plus longue du chapitre. Tu peux exploiter le décalage sans elle.',
    app: ['ondes-doppler', 'module_3b_cours', 'Cours : démontrer le décalage Doppler'], av: ['celerite', 'doppler'] },
  { id: 'sujet-exoplanete', palier: 3, min: 50, nom: 'Traiter un sujet long : détecter une exoplanète',
    cours: 'page 1, I.3, page 3, II.2.c, et pages 6 à 8, IV', ex: ['exoplanete'],
    q: 'Refais les questions 4, 5, 9 et 10 de l\'{exoplanete} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la démonstration pour un émetteur qui s\'éloigne, le passage aux longueurs d\'onde, la période lue sur plusieurs oscillations, puis le décalage très petit.',
    pq: 'Ce sujet fait établir le décalage Doppler pour la lumière : il suppose que la démonstration du cours est acquise.',
    app: ['ondes-doppler', 'module_3d_cours', 'Cours : applications et Doppler-Fizeau'], av: ['etablir-doppler', 'exploiter-doppler'] },
  { id: 'sujet-fusee', palier: 3, min: 60, nom: 'Traiter un sujet long sur plusieurs chapitres : la fusée au vinaigre',
    cours: 'tout le chapitre, plus réactif limitant, gaz parfait, lois de Newton et énergie mécanique', ex: ['fusee'],
    q: 'Refais les questions 8, 9 et 10 de l\'{fusee} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la fréquence reçue selon le sens du mouvement, l\'atténuation entre 1,0 m et 11 m, puis la vitesse juste avant l\'arrivée au sol.',
    pq: 'Ce sujet demande aussi quatre autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['attenuation-geometrique', 'exploiter-doppler'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'definir-onde', 'niveau-sonore', 'doppler',
  'mesurer-periode', 'trois-decibels',
  'attenuation-geometrique', 'exploiter-doppler',
  'additionner'
];

PARCOURS.lancer({
  titre: 'Ondes sonores et effet Doppler', chapitre: 'Physique, Tle spé, chapitre 11', numero: 11,
  cle: 'ondes-doppler-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
