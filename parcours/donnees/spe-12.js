/* ============================================================
   Parcours de travail, Tle spé, chapitre 12 : diffraction et interférences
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
  ['condition', 'Diffraction – Condition d\'observation'],
  ['figures', 'Diffraction – Figures et objets'],
  ['montage', 'Angle de diffraction – Montage à connaître'],
  ['influence-ecran', 'Angle de diffraction – Influence de D'],
  ['calculs-angle', 'Relation θ = λ/a – Calculs directs'],
  ['largeur-tache', 'Relation θ = λ/a – Largeur de la tache centrale'],
  ['longueur-laser', 'Mesurer avec la diffraction – Longueur d\'onde d\'un laser'],
  ['cheveu', 'Mesurer avec la diffraction – Épaisseur d\'un cheveu'],
  ['porte', 'Applications de la diffraction – Entendre derrière une porte'],
  ['lumiere-blanche', 'Applications de la diffraction – Lumière blanche'],
  ['nature', 'Conditions d\'interférences – Constructives ou destructives'],
  ['etablir-conditions', 'Conditions d\'interférences – Établir les conditions'],
  ['cuve', 'Différence de marche – Cuve à ondes'],
  ['ultrasons', 'Différence de marche – Émetteurs ultrasonores'],
  ['mesure-interfrange', 'Interfrange – Mesurer avec précision'],
  ['meme-figure', 'Interfrange – Diffraction et interférences sur la même figure'],
  ['calculs-interfrange', 'Relation de l\'interfrange – Calculs directs'],
  ['unites', 'Relation de l\'interfrange – Vérifier par les unités'],
  ['interfrange-delta', 'Établir l\'interfrange – À partir de δ'],
  ['franges-sombres', 'Établir l\'interfrange – Franges sombres'],
  ['python-somme', 'Programme Python – Somme de deux signaux'],
  ['python-phase', 'Programme Python – Du décalage à la différence de marche'],
  ['antireflet', 'Applications des interférences – Couche antireflet'],
  ['bulle', 'Applications des interférences – Bulle de savon'],
  ['blu-ray', 'Du DVD au Blu-ray'],
  ['young', 'L\'expérience de Young'],
  ['silence', 'Zones de silence'],
  ['gouttes', 'Gouttes d\'eau et météo']
];

/* Écritures répétées */
const a12 = 'a<sub>1−2</sub>';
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
  { id: 'definir-diffraction', ref: '12.1', palier: 0, min: 20, nom: 'Définir la diffraction et sa condition d\'observation',
    cours: 'pages 1 et 2, I.1', ex: ['condition', 'figures'],
    q: 'Définis la diffraction. À quelle condition l\'observe-t-on ? La longueur d\'onde change-t-elle après l\'ouverture ? Décris la figure obtenue avec une fente, puis avec un trou circulaire.',
    r: 'C\'est la modification de la direction de propagation d\'une onde au passage d\'une petite ouverture ou d\'un petit obstacle.<br>On l\'observe si la taille de l\'obstacle n\'est pas très grande devant la longueur d\'onde.<br>La longueur d\'onde, la fréquence et la célérité ne changent pas.<br>Fente : des taches alignées, perpendiculaires à la fente, avec une tache centrale plus large.<br>Trou : une tache centrale ronde entourée d\'anneaux.',
    pq: 'C\'est la définition de départ. Les sujets demandent souvent de nommer et de justifier le phénomène.',
    app: ['diffraction-interferences', 'module_1a_cours', 'Cours : le phénomène de diffraction'], av: [] },
  { id: 'angle', ref: '12.2', palier: 0, min: 20, nom: 'Connaître l\'expression de l\'angle de diffraction en fonction de la longueur d\'onde et de la largeur de la fente',
    cours: 'page 2, I.2', ex: ['calculs-angle:question 1'],
    q: 'Donne l\'expression de l\'angle de diffraction en fonction de la longueur d\'onde et de la largeur de la fente, avec les unités. Comment varie cet angle quand la fente est plus fine ?',
    r: l('θ = ' + fr('λ', 'a')) + 'θ est en radians, λ et a sont en mètres.<br>Plus la fente est fine, plus l\'angle est grand : la figure s\'élargit.',
    pq: 'C\'est la formule du cours sur la diffraction. Toutes les mesures s\'appuient dessus.',
    app: ['diffraction-interferences', 'module_1b_cours', 'Cours : angle de diffraction'], av: ['definir-diffraction'] },
  { id: 'definir-interferences', ref: '12.5', palier: 0, min: 20, nom: 'Définir les interférences et décrire la figure obtenue',
    cours: 'page 5, II.1, et page 6, II.2', ex: ['nature:questions 1, 2 et 4', 'mesure-interfrange:question 4'],
    q: 'Quand observe-t-on des interférences ? Que veut dire « sources synchrones » ? Décris la figure donnée par deux fentes d\'Young et explique les zones claires et sombres.',
    r: 'Quand deux ondes issues de deux sources synchrones se superposent.<br>Deux sources synchrones émettent en même temps et à la même fréquence.<br>On voit la figure de diffraction d\'une fente, avec des franges plus fines à l\'intérieur.<br>Franges brillantes : les ondes arrivent en phase, les interférences sont constructives.<br>Franges sombres : elles arrivent en opposition de phase, les interférences sont destructives.',
    pq: 'C\'est une définition du cours. Elle permet de justifier un phénomène sans aucun calcul.',
    app: ['diffraction-interferences', 'module_2a_cours', 'Cours : différence de marche et interférences'], av: [] },
  { id: 'conditions', ref: '12.6', palier: 0, min: 15, nom: 'Connaître les conditions d\'interférences constructives et destructives',
    cours: 'page 5, II.1', ex: ['nature:question 3'],
    q: 'Définis la différence de marche en un point M. Quelle condition doit-elle vérifier pour des interférences constructives ? Pour des interférences destructives ?',
    r: l('δ = S<sub>2</sub>M − S<sub>1</sub>M') + l('Constructives : δ = k × λ') + l(`Destructives : δ = (k + ${fr('1', '2')}) × λ`) + 'k est un entier relatif.',
    pq: 'Ce sont deux relations du cours. Sans elles, on ne peut pas conclure sur la nature des interférences.',
    app: ['diffraction-interferences', 'module_2a_cours', 'Cours : différence de marche et interférences'], av: ['definir-interferences'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'prevoir-diffraction', palier: 1, min: 20, nom: 'Prévoir si une onde est diffractée',
    cours: 'page 1, I.1, et page 4, I.4, exemple 1', ex: ['condition:question 3', 'porte'],
    q: `Un son de 170 Hz et un son de 17 kHz passent par une porte de 90 cm ${n('(c = 340 m·s<sup>−1</sup>)')}. Lequel est diffracté ? Justifie.`,
    r: l(`λ = ${fr('c', 'f')}`, `170 Hz : λ = ${fr('340', '170')} = 2,0 m`, `17 kHz : λ = ${fr('340', '17 × ' + p10('3'))} = 0,020 m`) + 'La porte n\'est pas grande devant 2,0 m : le son grave est diffracté.<br>Elle est très grande devant 2,0 cm : la diffraction du son aigu n\'est pas visible.',
    pq: 'C\'est la définition appliquée à un cas concret : calculer une longueur d\'onde, puis la comparer à l\'ouverture.',
    app: ['diffraction-interferences', 'module_1_simulation', 'Animation : diffraction par un obstacle'], av: ['definir-diffraction'] },
  { id: 'calculer-angle', palier: 1, min: 20, nom: 'Calculer un angle de diffraction, une longueur d\'onde ou une largeur de fente',
    cours: 'page 2, I.2', ex: ['calculs-angle:questions 2 et 3'],
    q: 'Un laser de longueur d\'onde 650 nm éclaire un fil de 0,10 mm de diamètre. Calcule l\'angle de diffraction. Quelle serait la largeur d\'une fente qui donne un angle deux fois plus grand ?',
    r: l(`θ = ${fr('650 × ' + p10('−9'), '0,10 × ' + p10('−3'))}`, `θ = 6,5 × ${p10('−3')} rad`) + 'L\'angle est deux fois plus grand si la largeur est deux fois plus petite : 0,050 mm.',
    pq: 'C\'est l\'utilisation directe de la formule. Les erreurs viennent surtout des puissances de 10.',
    app: ['diffraction-interferences', 'module_1_questions', 'Questions : diffraction'], av: ['angle'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'marche', ref: '12.7', palier: 2, min: 30, nom: 'Calculer une différence de marche et conclure',
    cours: 'page 5, II.1', ex: ['cuve', 'ultrasons'],
    q: 'Deux haut-parleurs synchrones émettent un son de longueur d\'onde 40 cm. Un point M est à 2,00 m de l\'un et à 2,60 m de l\'autre. Le son y est-il fort ou faible ?',
    r: l('δ = 2,60 − 2,00 = 0,60 m', `${fr('δ', 'λ')} = ${fr('0,60', '0,40')}`, `${fr('δ', 'λ')} = 1,5`) + 'C\'est un entier plus un demi : les interférences sont destructives, le son est faible.',
    pq: 'Les sujets le demandent, une fois les conditions connues. La méthode est toujours la même : calculer, diviser par la longueur d\'onde, conclure.',
    app: ['diffraction-interferences', 'module_2_simulation', 'Animation : différence de marche'], av: ['conditions'] },
  { id: 'montage', ref: '12.3', palier: 2, min: 25, nom: 'Schématiser le montage de diffraction et relier l\'angle à la tache centrale',
    cours: 'page 2, I.2, et page 3, démonstration', ex: ['montage', 'influence-ecran'],
    q: 'Dessine le montage : laser, fente, écran, distance D, largeur l de la tache centrale, angle de diffraction. Exprime ensuite cet angle en fonction de l et de D.',
    r: 'L\'angle va de l\'axe du laser jusqu\'à la première extinction. Dans le triangle rectangle, le côté opposé est la moitié de la tache centrale.' + l(`tan θ = ${fr('l/2', 'D')}`, 'θ petit et en radians : tan θ ≈ θ', `θ = ${fr('l', '2D')}`),
    pq: 'Ton cours le dit : ce montage est à connaître. Il faut savoir le refaire avant de mesurer quelque chose avec la diffraction.',
    app: ['diffraction-interferences', 'module_1b_cours', 'Cours : angle de diffraction'], av: ['angle'] },
  { id: 'mesurer', ref: '12.4', palier: 2, min: 35, nom: 'Mesurer une longueur d\'onde ou une taille avec la diffraction',
    cours: 'page 3, applications 1 et 2', ex: ['largeur-tache', 'longueur-laser', 'cheveu'],
    q: 'Un laser de longueur d\'onde 650 nm éclaire un cheveu. Sur un écran placé à 2,00 m, la tache centrale mesure 3,2 cm. Calcule le diamètre du cheveu.',
    r: l(`θ = ${fr('l', '2D')} et θ = ${fr('λ', 'a')}`, `a = ${fr('2 × λ × D', 'l')}`, `a = ${fr('2 × 650 × ' + p10('−9') + ' × 2,00', '3,2 × ' + p10('−2'))}`, `a = 8,1 × ${p10('−5')} m`, 'a = 81 µm'),
    pq: 'Il faut réunir les deux expressions de l\'angle : on le travaille quand chacune est acquise.',
    app: ['diffraction-interferences', 'module_1c_cours', 'Cours : exploiter une droite'], av: ['montage', 'calculer-angle'] },
  { id: 'sujet-blu-ray', palier: 2, min: 50, nom: 'Traiter un sujet type bac : du DVD au Blu-ray',
    cours: 'pages 1 à 5', ex: ['blu-ray'],
    q: 'Refais les questions 2, 4, 6 et 10 de l\'{blu-ray} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'angle en fonction de la tache centrale, le coefficient directeur de la droite, la longueur d\'onde du Blu-ray, puis la plus petite hauteur qui donne des interférences destructives.',
    pq: 'Un sujet complet réunit la diffraction et les interférences : on le garde pour quand les indispensables sont acquis.',
    app: ['diffraction-interferences', 'module_4', 'Exercices guidés'], av: ['prevoir-diffraction', 'montage', 'mesurer', 'marche'] },
  { id: 'sujet-silence', palier: 2, min: 45, nom: 'Traiter un sujet type bac : zones de silence',
    cours: 'page 5, II.1, et page 7, II.4', ex: ['silence'],
    q: 'Refais les questions 5, 6, 7 et 10 de l\'{silence} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le rapport entre la différence de marche et la longueur d\'onde pour chaque fréquence, puis le retard d\'une demi-période pour le casque.',
    pq: 'Un sujet complet sur les interférences sonores : on le garde pour quand les indispensables sont acquis. Sa question 11, en Python, est au palier suivant.',
    app: null, av: ['prevoir-diffraction', 'marche'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'etablir-conditions', palier: 3, min: 20, nom: 'Établir les conditions d\'interférences à partir du retard',
    cours: 'page 5, II.1', ex: ['etablir-conditions'],
    q: 'À partir du retard d\'une onde sur l\'autre, retrouve la condition d\'interférences constructives sur la différence de marche.',
    r: l(`τ = ${fr('δ', 'c')}`) + 'Les ondes sont en phase si le retard est un nombre entier de périodes.' + l('τ = k × T', 'δ = k × c × T', 'c × T = λ', 'δ = k × λ'),
    pq: 'Connaître les conditions suffit pour la plupart des questions. Les établir demande plus de recul.',
    app: ['diffraction-interferences', 'module_2a_cours', 'Cours : différence de marche et interférences'], av: ['conditions'] },
  { id: 'interfrange', ref: '12.8', palier: 3, min: 35, nom: 'Mesurer un interfrange et exploiter sa relation (donnée)',
    cours: 'page 6, II.2', ex: ['mesure-interfrange', 'calculs-interfrange', 'unites', 'meme-figure'],
    q: `Sur un écran placé à 2,00 m de deux fentes distantes de 0,20 mm, 5 interfranges mesurent 32 mm. Calcule la longueur d'onde. Donnée : ${n('i = ' + fr('λ × D', a12))}.`,
    r: l('5i = 32 mm donc i = 6,4 mm', `λ = ${fr('i × ' + a12, 'D')}`, `λ = ${fr('6,4 × ' + p10('−3') + ' × 0,20 × ' + p10('−3'), '2,00')}`, `λ = 6,4 × ${p10('−7')} m`, 'λ = 640 nm'),
    pq: 'La relation est donnée dans l\'énoncé : ton cours dit qu\'elle n\'est pas à connaître. C\'est plus rare dans les sujets.',
    app: ['diffraction-interferences', 'module_3a_cours', 'Cours : l\'interfrange'], av: ['definir-interferences'] },
  { id: 'etablir-interfrange', ref: '12.9', palier: 3, min: 30, nom: 'Établir l\'expression de l\'interfrange',
    cours: 'page 7, II.3', ex: ['interfrange-delta', 'franges-sombres'],
    q: `La différence de marche au point d'abscisse x est ${n('δ = ' + fr(a12 + ' × x', 'D'))}. Établis l'expression de l'interfrange.`,
    r: 'Au centre d\'une frange brillante, δ est un multiple entier de la longueur d\'onde.' + l(`${fr(a12 + ' × x<sub>k</sub>', 'D')} = k × λ`, `x<sub>k</sub> = ${fr('k × λ × D', a12)}`, 'i = x<sub>k+1</sub> − x<sub>k</sub>', `i = ${fr('λ × D', a12)}`),
    pq: 'C\'est une démonstration : elle combine la condition d\'interférences et une expression donnée.',
    app: ['diffraction-interferences', 'module_3b_cours', 'Cours : établir l\'interfrange'], av: ['conditions', 'interfrange'] },
  { id: 'couches-minces', palier: 3, min: 35, nom: 'Expliquer un antireflet ou les couleurs d\'une bulle de savon',
    cours: 'page 7, II.4 et II.5', ex: ['antireflet', 'bulle'],
    q: 'Pour supprimer le reflet d\'un verre, la différence de marche entre les deux rayons réfléchis vaut deux fois l\'indice fois l\'épaisseur de la couche. Quelle épaisseur minimale faut-il, avec un indice de 1,40 et une longueur d\'onde de 560 nm ?',
    r: 'Il faut des interférences destructives.' + l(`2n × e = ${fr('λ', '2')}`, `e = ${fr('λ', '4n')}`, `e = ${fr('560', '4 × 1,40')}`, 'e = 100 nm'),
    pq: 'La situation est nouvelle et la différence de marche est donnée : il faut avoir du recul sur les conditions.',
    app: ['diffraction-interferences', 'module_3c_cours', 'Cours : couleurs interférentielles et applications'], av: ['marche'] },
  { id: 'lumiere-blanche', palier: 3, min: 20, nom: 'Expliquer une figure obtenue en lumière blanche',
    cours: 'page 4, I.3, et page 7, II.5', ex: ['lumiere-blanche'],
    q: 'On éclaire une fente avec de la lumière blanche. Pourquoi le centre est-il blanc ? De quelle couleur est le bord de la tache centrale ?',
    r: 'Au centre, toutes les couleurs se superposent : on voit du blanc.<br>La tache centrale est plus large pour les grandes longueurs d\'onde. Le rouge s\'étale donc plus loin que le violet : le bord est rougeâtre.',
    pq: 'C\'est une situation plus riche que le laser : à garder pour quand l\'angle de diffraction est acquis.',
    app: ['diffraction-interferences', 'module_1d_cours', 'Cours : lumière blanche et applications'], av: ['calculer-angle', 'montage'] },
  { id: 'python', ref: '12.10', palier: 3, min: 30, nom: 'Représenter la somme de deux signaux sinusoïdaux en Python',
    cours: 'page 5, II.1', ex: ['python-somme', 'python-phase'],
    q: 'Dans un programme, s1 et s2 sont deux signaux sinusoïdaux de même période et de même amplitude, décalés d\'une phase phi. Quelle ligne calcule leur somme ? Que voit-on si phi vaut 0, puis np.pi ?',
    r: l('s = s1 + s2') + 'phi = 0 : les signaux sont en phase, l\'amplitude est doublée (interférences constructives).<br>phi = np.pi : ils sont en opposition de phase, la somme est nulle (interférences destructives).',
    pq: 'C\'est une capacité numérique du programme, rare dans les sujets écrits.',
    app: null, av: ['conditions'] },
  { id: 'sujet-young', palier: 3, min: 45, nom: 'Traiter un sujet long : l\'expérience de Young',
    cours: 'pages 1 à 7', ex: ['young'],
    q: 'Refais les questions 4, 6, 8 et 10 de l\'{young} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'interfrange établi puis utilisé, la largeur d\'une fente trouvée avec la diffraction, puis la nature de la frange au point donné.',
    pq: 'Ce sujet fait établir puis utiliser l\'interfrange : il suppose que ces deux compétences sont acquises.',
    app: ['diffraction-interferences', 'module_3d_cours', 'Cours : interférences et diffraction'], av: ['marche', 'mesurer', 'etablir-interfrange'] },
  { id: 'sujet-gouttes', palier: 3, min: 55, nom: 'Traiter un sujet long sur plusieurs chapitres : gouttes d\'eau et météo',
    cours: 'pages 1 à 4, plus énergie, forces, effet Doppler et pH', ex: ['gouttes'],
    q: 'Refais les questions 1, 2 et 8 de l\'{gouttes} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'angle converti en radians, l\'effet de la taille des gouttes sur la couronne, puis la vitesse trouvée avec le décalage Doppler.',
    pq: 'Ce sujet demande aussi quatre autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['calculer-angle', 'lumiere-blanche'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'definir-diffraction', 'angle', 'conditions',
  'prevoir-diffraction', 'calculer-angle',
  'marche', 'mesurer',
  'interfrange'
];

PARCOURS.lancer({
  titre: 'Diffraction et interférences', chapitre: 'Physique, Tle spé, chapitre 12', numero: 12,
  cle: 'diffraction-interferences-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
