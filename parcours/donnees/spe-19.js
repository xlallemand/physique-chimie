/* ============================================================
   Parcours de travail, Tle spé, chapitre 19 : lunette astronomique
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr } = PARCOURS;      // aides d'écriture : voir parcours/LISEZMOI.md

/* ------------------------------------------------------------
   1. EXERCICES PAPIER (feuille Exercices-TSpe4), dans l'ordre de la feuille.
   Le numéro affiché est la place dans cette liste : si un exercice est
   ajouté, retiré ou déplacé, il suffit de faire pareil ici.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   Contrôle : python3 parcours/verifier.py CHEMIN/Cours-TSpe
   ------------------------------------------------------------ */
const EXERCICES = [
  ['focale', 'Lentille convergente – Distance focale et vergence'],
  ['trois-rayons', 'Lentille convergente – Trois rayons particuliers'],
  ['image-reelle', 'Construire une image – Image réelle'],
  ['retrouver-objet', 'Construire une image – Retrouver l\'objet, effet loupe'],
  ['position-image', 'Relation de conjugaison – Position et taille d\'une image'],
  ['videoprojecteur', 'Relation de conjugaison – Vidéoprojecteur'],
  ['completer-rayons', 'L\'infini et les plans focaux – Compléter les rayons'],
  ['vrai-faux', 'L\'infini et les plans focaux – Vrai ou faux'],
  ['construire-infini', 'Objet à l\'infini – Construire l\'image'],
  ['photo-lune', 'Objet à l\'infini – Photographier la Lune'],
  ['placer-objet', 'Image à l\'infini – Placer l\'objet'],
  ['sans-fatigue', 'Image à l\'infini – Observer sans fatigue'],
  ['lune-soleil', 'Diamètre apparent – La Lune et le Soleil'],
  ['oeil', 'Diamètre apparent – Ce que l\'œil distingue'],
  ['reconnaitre', 'Constitution d\'une lunette – Reconnaître une lunette afocale'],
  ['choisir-lentilles', 'Constitution d\'une lunette – Choisir et placer les lentilles'],
  ['completer-schema', 'Construction dans une lunette – Compléter le schéma'],
  ['schema-complet', 'Construction dans une lunette – Schéma complet à l\'échelle'],
  ['demonstration', 'Grossissement – Démonstration'],
  ['applications', 'Grossissement – Applications directes'],
  ['fiche', 'Lunette commerciale – Lire une fiche technique'],
  ['luminosite', 'Lunette commerciale – Luminosité'],
  ['cercle-position', 'Cercle oculaire – Position et diamètre'],
  ['cercle-grossissement', 'Cercle oculaire – Lien avec le grossissement'],
  ['meudon', 'La grande lunette de Meudon'],
  ['maquette', 'Une maquette de lunette en classe'],
  ['jupiter', 'Choisir une lunette pour voir Jupiter'],
  ['satellites', 'Les satellites de Jupiter']
];

/* Écritures répétées */
const f1 = 'f<sub>1</sub>′', f2 = 'f<sub>2</sub>′', AB1 = 'A<sub>1</sub>B<sub>1</sub>';
const bar = x => `<span style="display:inline-block;border-top:1.5px solid currentColor;line-height:1.25">${x}</span>`;   // mesure algébrique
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
  { id: 'lentille', ref: '19.1', palier: 0, min: 20, nom: 'Connaître une lentille convergente (centre, foyers, distance focale, vergence)',
    cours: 'page 1, I.1', ex: ['focale', 'trois-rayons'],
    q: 'Donne la définition de la vergence en fonction de la distance focale, avec les unités. Calcule la vergence d\'une lentille de distance focale 25 cm. Que devient un rayon qui passe par le centre optique ? Un rayon parallèle à l\'axe ? Un rayon qui passe par le foyer objet ?',
    r: l(`v = ${fr('1', 'f′')}`, `v = ${fr('1', '0,25')}`, 'v = 4,0 δ') + 'f′ est en mètres, v en dioptries (δ).<br>Par le centre optique : il n\'est pas dévié.<br>Parallèle à l\'axe : il ressort en passant par le foyer image F′.<br>Par le foyer objet F : il ressort parallèle à l\'axe.',
    pq: 'Ce sont les définitions de départ. Tous les schémas du chapitre utilisent ces trois rayons.',
    app: ['lunette-astronomique', 'module_1_cours', 'Cours : lentille convergente'], av: [] },
  { id: 'infini', ref: '19.4', palier: 0, min: 25, nom: 'Connaître le lien entre l\'infini et les plans focaux',
    cours: 'pages 3 et 4, I.3 et I.4', ex: ['completer-rayons', 'vrai-faux'],
    q: 'Où se forme l\'image d\'un objet à l\'infini ? Où faut-il placer un objet pour que son image soit à l\'infini ? À quoi ressemblent les rayons dans chaque cas ?',
    r: 'Objet à l\'infini : les rayons issus d\'un point arrivent parallèles entre eux, et l\'image est dans le plan focal image.<br>Objet dans le plan focal objet : les rayons issus d\'un point ressortent parallèles entre eux, et l\'image est à l\'infini.',
    pq: 'Ton cours le dit : c\'est très important. Tout le fonctionnement de la lunette en découle.',
    app: ['lunette-astronomique', 'module_2_cours', 'Cours : l\'infini et le plan focal'], av: ['lentille'] },
  { id: 'constitution', ref: '19.5', palier: 0, min: 20, nom: 'Reconnaître objectif et oculaire et définir une lunette afocale',
    cours: 'page 5, II.1 et II.3', ex: ['reconnaitre', 'choisir-lentilles'],
    q: 'Nomme les deux lentilles d\'une lunette et dis de quel côté est chacune. Que veut dire « afocale » ? Où sont alors les foyers ? Quel est l\'intérêt pour l\'œil ?',
    r: 'L\'objectif est du côté de l\'objet observé, l\'oculaire du côté de l\'œil.<br>Afocale : l\'image d\'un objet à l\'infini est à l\'infini.<br>Le foyer image de l\'objectif et le foyer objet de l\'oculaire sont confondus.<br>L\'œil observe sans fatigue, car il n\'a pas besoin d\'accommoder.',
    pq: 'C\'est une définition du cours, et presque tous les sujets sur la lunette commencent par elle.',
    app: ['lunette-astronomique', 'module_3b_cours', 'Cours : constitution et construction de la lunette'], av: ['infini'] },
  { id: 'definir-grossissement', ref: '19.7', palier: 0, min: 20, nom: 'Définir le grossissement',
    cours: 'page 5, II.2, et page 6, II.5.a', ex: ['lune-soleil', 'demonstration:question 1'],
    q: 'Qu\'est-ce que le diamètre apparent d\'un objet ? Définis le grossissement d\'une lunette. A-t-il une unité ?',
    r: 'Le diamètre apparent est l\'angle sous lequel on voit l\'objet.' + l(`G = ${fr('α′', 'α')}`) + 'α′ est l\'angle sous lequel on voit l\'objet dans la lunette, α celui sous lequel on le voit à l\'œil nu.<br>C\'est un rapport de deux angles : il n\'a pas d\'unité.',
    pq: 'C\'est la définition la plus demandée du chapitre. La démonstration de l\'expression part d\'elle.',
    app: ['lunette-astronomique', 'module_3a_cours', 'Cours : observation sans fatigue et diamètre apparent'], av: [] },
  { id: 'expression-grossissement', palier: 0, min: 15, nom: 'Connaître l\'expression du grossissement en fonction des distances focales',
    cours: 'page 7, II.5.b', ex: ['applications'],
    q: 'Donne l\'expression du grossissement en fonction des distances focales de l\'objectif et de l\'oculaire. Calcule-le pour un objectif de 800 mm et un oculaire de 20 mm. Comment choisir les lentilles pour grossir beaucoup ?',
    r: l(`G = ${fr(f1, f2)}`, `G = ${fr('800', '20')}`, 'G = 40') + 'Il faut un objectif de grande distance focale et un oculaire de courte distance focale.',
    pq: 'C\'est une formule du cours. Sans elle, on ne peut rien calculer sur une lunette réelle.',
    app: ['lunette-astronomique', 'module_3c_cours', 'Cours : grossissement et lunette commerciale'], av: ['definir-grossissement'] },
  { id: 'conjugaison', ref: '19.3', palier: 0, min: 30, nom: 'Utiliser les relations de conjugaison et de grandissement',
    cours: 'page 2, I.2', ex: ['position-image', 'videoprojecteur'],
    q: 'Écris la relation de conjugaison et celle du grandissement. Un objet est placé 30 cm avant une lentille de distance focale 10 cm. Trouve la position de l\'image et le grandissement.',
    r: l(`${fr('1', bar('OA′'))} − ${fr('1', bar('OA'))} = ${fr('1', 'f′')}`, `γ = ${fr(bar('OA′'), bar('OA'))}`) + 'L\'objet est avant la lentille :' + l(`${bar('OA')} = −30 cm`, `${fr('1', bar('OA′'))} = ${fr('1', '10')} − ${fr('1', '30')}`, `${bar('OA′')} = 15 cm`) + l(`γ = ${fr('15', '−30')} = −0,50`) + 'L\'image est réelle, renversée et deux fois plus petite.',
    pq: 'Ce sont deux formules du cours. L\'erreur classique est d\'oublier le signe de la position de l\'objet.',
    app: ['lunette-astronomique', 'module_1_questions', 'Questions : lentille convergente'], av: ['lentille'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'lunette-reelle', ref: '19.9', palier: 1, min: 35, nom: 'Exploiter une lunette réelle : grossissement, pouvoir séparateur, diamètre apparent',
    cours: 'page 5, II.2, et page 7, II.5.c', ex: ['oeil', 'fiche', 'luminosite'],
    q: `Un cratère de la Lune a un diamètre de 30 km. La Lune est à ${n('3,84 × ' + p10('5') + ' km')} et l'œil distingue un angle de ${n('3,0 × ' + p10('−4') + ' rad')}. Voit-on ce cratère à l'œil nu ? Et avec une lunette de grossissement 45 ?`,
    r: l(`α = ${fr('30', '3,84 × ' + p10('5'))}`, `α = 7,8 × ${p10('−5')} rad`) + 'C\'est plus petit que ce que l\'œil distingue : on ne le voit pas.' + l('α′ = G × α', `α′ = 45 × 7,8 × ${p10('−5')}`, `α′ = 3,5 × ${p10('−3')} rad`) + 'C\'est plus grand : on le voit dans la lunette.',
    pq: 'C\'est la question la plus fréquente sur ce chapitre : calculer un angle, le multiplier par le grossissement, puis le comparer.',
    app: ['lunette-astronomique', 'module_3c_cours', 'Cours : grossissement et lunette commerciale'], av: ['expression-grossissement'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'schema', ref: '19.6', palier: 2, min: 40, nom: 'Schématiser une lunette afocale et tracer le faisceau émergent',
    cours: 'page 6, II.4', ex: ['completer-schema', 'schema-complet'],
    q: 'Dessine une lunette afocale et trace la marche de deux rayons issus d\'un point à l\'infini, hors de l\'axe. Dans quel ordre fais-tu les étapes ?',
    r: '1. Placer les deux lentilles, avec le foyer image de l\'objectif confondu avec le foyer objet de l\'oculaire.<br>2. Tracer le rayon qui passe par le centre de l\'objectif, sans déviation : il coupe le plan focal commun en B<sub>1</sub>.<br>3. L\'autre rayon arrive parallèle au premier et passe aussi par B<sub>1</sub>.<br>4. Tracer en pointillés la droite qui passe par B<sub>1</sub> et par le centre de l\'oculaire : elle donne la direction de sortie.<br>5. Les deux rayons sortent parallèles à cette droite.',
    pq: 'Les sujets demandent de compléter ce schéma. Il demande de l\'entraînement, une fois les plans focaux acquis.',
    app: ['lunette-astronomique', 'module_3_simulation', 'Simulateur : lunette afocale'], av: ['constitution'] },
  { id: 'demontrer-grossissement', ref: '19.8', palier: 2, min: 25, nom: 'Établir l\'expression du grossissement en fonction des distances focales',
    cours: 'page 7, II.5.b (démonstration à savoir faire)', ex: ['demonstration:questions 2, 3 et 4'],
    q: 'À partir de la définition du grossissement et du schéma de la lunette afocale, établis son expression en fonction des distances focales.',
    r: 'Dans les deux triangles rectangles qui ont l\'image intermédiaire pour côté :' + l(`tan α = ${fr(AB1, f1)}`, `tan α′ = ${fr(AB1, f2)}`) + 'Les angles sont petits et en radians :' + l('tan α ≈ α et tan α′ ≈ α′', `G = ${fr('α′', 'α')}`, `G = ${fr(AB1, f2)} × ${fr(f1, AB1)}`, `G = ${fr(f1, f2)}`),
    pq: 'Ton cours le dit : cette démonstration est à savoir faire. Il faut d\'abord savoir placer les deux angles sur le schéma.',
    app: ['lunette-astronomique', 'module_3_questions', 'Questions : lunette astronomique'], av: ['definir-grossissement', 'schema'] },
  { id: 'image-infini', palier: 2, min: 25, nom: 'Calculer la taille d\'une image ou un angle avec un objet à l\'infini',
    cours: 'pages 3 et 4, I.4, et page 5, II.1', ex: ['photo-lune', 'sans-fatigue'],
    q: `On photographie un astre vu sous un angle de ${n('5,0 × ' + p10('−3') + ' rad')}, avec un objectif de distance focale 400 mm. Où faut-il placer le capteur ? Quelle est la taille de l'image ?`,
    r: 'L\'astre est à l\'infini : le capteur est dans le plan focal image, à 400 mm de la lentille.' + l('A′B′ = f′ × tan α', `A′B′ = 400 × 5,0 × ${p10('−3')}`, 'A′B′ = 2,0 mm'),
    pq: 'C\'est la même figure que dans la lunette, avec une seule lentille. Les sujets s\'en servent pour l\'image intermédiaire.',
    app: ['lunette-astronomique', 'module_2_questions', 'Questions : l\'infini et le plan focal'], av: ['infini', 'definir-grossissement'] },
  { id: 'sujet-meudon', palier: 2, min: 55, nom: 'Traiter un sujet type bac : la grande lunette de Meudon',
    cours: 'partie II', ex: ['meudon'],
    q: 'Refais les questions 3, 6, 7 et 9 de l\'{meudon} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la taille de l\'image intermédiaire, le schéma complet, la démonstration du grossissement, puis le plus petit détail visible sur Mars.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis. Sa partie 4 porte sur le cercle oculaire, au palier suivant.',
    app: ['lunette-astronomique', 'module_4', 'Exercices guidés'], av: ['lunette-reelle', 'schema', 'demontrer-grossissement', 'image-infini'] },
  { id: 'sujet-maquette', palier: 2, min: 55, nom: 'Traiter un sujet type bac : une maquette de lunette en classe',
    cours: 'parties I et II', ex: ['maquette'],
    q: 'Refais les questions 2, 5, 6 et 10 de l\'{maquette} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la distance focale trouvée avec la relation de conjugaison, l\'angle sous lequel on voit la lettre, la taille de l\'image intermédiaire, puis le grossissement expérimental.',
    pq: 'Un sujet complet, proche des travaux pratiques : on le garde pour quand les indispensables sont acquis.',
    app: null, av: ['conjugaison', 'schema', 'image-infini'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'construire', ref: '19.2', palier: 3, min: 40, nom: 'Construire l\'image d\'un objet par une lentille',
    cours: 'pages 1 et 2, I.1, et page 4', ex: ['image-reelle', 'retrouver-objet', 'construire-infini', 'placer-objet'],
    q: 'Un objet est placé entre le foyer objet et la lentille. Comment construire son image ? Est-elle réelle ou virtuelle ? À quel instrument cela correspond-il ?',
    r: 'On trace le rayon qui passe par le centre optique et le rayon parallèle à l\'axe, qui ressort par F′.<br>Ces rayons s\'écartent après la lentille : on les prolonge en pointillés vers l\'arrière.<br>L\'image est du même côté que l\'objet, virtuelle, droite et plus grande : c\'est une loupe.',
    pq: 'Les sujets demandent surtout le schéma de la lunette. La construction avec une seule lentille y est plus rare.',
    app: ['lunette-astronomique', 'module_2_simulation', 'Atelier : foyers et infini'], av: ['lentille', 'infini'] },
  { id: 'cercle', ref: '19.10', palier: 3, min: 35, nom: 'Placer et calculer le cercle oculaire',
    cours: 'page 7, II.5.d', ex: ['cercle-position', 'cercle-grossissement'],
    q: 'Définis le cercle oculaire. Pourquoi y place-t-on l\'œil ? Calcule sa position pour une lunette afocale de distances focales 800 mm et 20 mm.',
    r: 'C\'est l\'image de l\'objectif donnée par l\'oculaire. Toute la lumière qui entre dans la lunette y passe.' + l(`${bar('O<sub>2</sub>O<sub>1</sub>')} = −(800 + 20) = −820 mm`, `${fr('1', bar('O<sub>2</sub>C'))} = ${fr('1', '20')} − ${fr('1', '820')}`, `${bar('O<sub>2</sub>C')} = 20,5 mm`) + 'Il est juste après l\'oculaire.',
    pq: 'Il n\'est pas au programme du bac, mais ton cours en parle : à garder pour la fin.',
    app: ['lunette-astronomique', 'module_3d_cours', 'Cours : cercle oculaire'], av: ['constitution', 'conjugaison'] },
  { id: 'sujet-jupiter', palier: 3, min: 60, nom: 'Traiter un sujet long : choisir une lunette pour voir Jupiter',
    cours: 'tout le chapitre', ex: ['jupiter'],
    q: 'Refais les questions 3, 7, 9 et 11 de l\'{jupiter} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le grossissement minimal, la réponse au vendeur, la taille de l\'image sur le capteur, puis le déplacement de l\'oculaire pour un objet proche.',
    pq: 'Il faut comparer, choisir et argumenter, avec le cercle oculaire et un objet qui n\'est plus à l\'infini : ce sujet suppose que le reste est solide.',
    app: null, av: ['lunette-reelle', 'image-infini', 'conjugaison', 'cercle'] },
  { id: 'sujet-satellites', palier: 3, min: 60, nom: 'Traiter un sujet long sur plusieurs chapitres : les satellites de Jupiter',
    cours: 'partie II, plus satellites, diffraction et effet Doppler', ex: ['satellites'],
    q: 'Refais les questions 1, 3, 4 et 9 de l\'{satellites} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le schéma de la lunette, l\'angle entre Io et Jupiter, la limite due à la diffraction, puis la masse de Jupiter.',
    pq: 'Ce sujet demande aussi trois autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['lunette-reelle', 'schema'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'infini', 'constitution', 'definir-grossissement', 'expression-grossissement',
  'lunette-reelle',
  'schema', 'demontrer-grossissement', 'image-infini',
  'construire'
];

PARCOURS.lancer({
  titre: 'Lunette astronomique', chapitre: 'Physique, Tle spé, chapitre 19', numero: 19,
  cle: 'lunette-astronomique-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
