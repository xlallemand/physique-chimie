/* ============================================================
   Parcours de travail, Tle spé, chapitre 23 : électrolyse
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
  ['qr-k', 'Transformation forcée – Comparer Qr et K'],
  ['decharger', 'Transformation forcée – Décharger et recharger'],
  ['legender', 'Électrolyseur – Légender un schéma'],
  ['recharger', 'Électrolyseur – Recharger une pile'],
  ['eau', 'Réactions aux électrodes – Électrolyse de l\'eau'],
  ['sulfate', 'Réactions aux électrodes – Une solution de sulfate de cuivre'],
  ['charge', 'Charge électrique – Relation Q = I × Δt', 'Relation entre charge et intensité'],
  ['telephone', 'Charge électrique – Charger un téléphone'],
  ['argent', 'Masse déposée – Un dépôt d\'argent'],
  ['rhodiage', 'Masse déposée – Le rhodiage d\'une bague'],
  ['nickelage', 'Durée ou intensité – Le nickelage d\'une pièce'],
  ['etamage', 'Durée ou intensité – L\'étamage d\'un circuit'],
  ['dihydrogene', 'Volume de gaz – Produire du dihydrogène'],
  ['dichlore', 'Volume de gaz – Produire du dichlore'],
  ['plomb', 'Accumulateurs – La batterie au plomb'],
  ['voiture', 'Accumulateurs – La batterie d\'une voiture électrique'],
  ['combustible', 'Pile à combustible – Fonctionnement'],
  ['stocker', 'Pile à combustible – Stocker l\'électricité'],
  ['photosynthese', 'Organismes chlorophylliens – La photosynthèse'],
  ['comparer', 'Conversions d\'énergie – Comparer les dispositifs'],
  ['station', 'Respirer dans la station spatiale'],
  ['metaux', 'Déposer et récupérer des métaux'],
  ['hydrogene', 'L\'hydrogène, du vent à la route'],
  ['piscine', 'Le chlore d\'une piscine']
];

/* Écritures répétées */
const em = 'e<sup>−</sup>', ne = 'n(e<sup>−</sup>)', Qr = 'Q<sub>r</sub>';
const Cu2 = 'Cu<sup>2+</sup>', Zn2 = 'Zn<sup>2+</sup>', Hp = 'H<sup>+</sup>';
const H2 = 'H<sub>2</sub>', O2 = 'O<sub>2</sub>', H2O = 'H<sub>2</sub>O';
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10
const F = n('F = 9,65 × 10<sup>4</sup> C·mol<sup>−1</sup>');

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
  { id: 'forcee', ref: '23.1', palier: 0, min: 25, nom: 'Distinguer transformation spontanée et transformation forcée',
    cours: 'pages 1 et 2, I.1', ex: ['qr-k', 'decharger'],
    q: 'Quelle est la différence entre une transformation spontanée et une transformation forcée ? Comment évolue le quotient de réaction dans chaque cas ?',
    r: 'Spontanée : elle se fait toute seule, et le quotient de réaction se rapproche de la constante d\'équilibre.<br>Forcée : un générateur apporte de l\'énergie, et le quotient de réaction s\'éloigne de la constante d\'équilibre.',
    pq: 'C\'est la définition qui ouvre le chapitre : elle sépare l\'électrolyse de la pile.',
    app: ['electrolyse', 'module_1_cours', 'Cours : transformation spontanée et transformation forcée'], av: [] },
  { id: 'electrolyseur', ref: '23.2', palier: 0, min: 30, nom: 'Connaître la constitution et le fonctionnement d\'un électrolyseur',
    cours: 'page 2, I.2', ex: ['legender', 'recharger'],
    q: 'De quoi est constitué un électrolyseur ? Où se fait l\'oxydation ? Et la réduction ? Quelle électrode est reliée à la borne positive du générateur ? Quelle conversion d\'énergie est réalisée ?',
    r: 'Une cuve avec un électrolyte, deux électrodes et un générateur continu.<br>Oxydation à l\'anode, réduction à la cathode.<br>L\'anode est reliée à la borne positive : le générateur en retire des électrons. La cathode est reliée à la borne négative.<br>L\'énergie électrique est convertie en énergie chimique.',
    pq: 'Ce sont des définitions du cours, utilisées dans tous les sujets sur l\'électrolyse.',
    app: ['electrolyse', 'module_2_cours', 'Cours : l\'électrolyseur'], av: ['forcee'] },
  { id: 'charge', ref: '23.4', palier: 0, min: 25, nom: 'Relier charge, intensité, durée et quantité d\'électrons',
    cours: 'page 3, II', ex: ['charge', 'telephone'],
    q: `Donne l'expression de la charge électrique en fonction de l'intensité et de la durée, puis en fonction de la quantité d'électrons. Un électrolyseur fonctionne 1,0 h avec 5,0 A : calcule la quantité d'électrons échangés. Donnée : ${F}.`,
    r: l('Q = I × Δt', `Q = ${ne} × F`) + l(`Q = 5,0 × 3600 = 1,8 × ${p10('4')} C`, `${ne} = ${fr('1,8 × ' + p10('4'), '9,65 × ' + p10('4'))}`, `${ne} = 0,19 mol`),
    pq: 'Ce sont les deux formules du chapitre, les mêmes que pour une pile. Tous les calculs de masse et de durée en partent.',
    app: ['electrolyse', 'module_3_cours', 'Cours : charge électrique et quantités de matière'], av: [] },
  { id: 'dispositifs', ref: '23.6', palier: 0, min: 45, nom: 'Citer des dispositifs de stockage et de conversion d\'énergie chimique',
    cours: 'pages 5 et 6, III', ex: ['comparer', 'plomb', 'voiture', 'combustible', 'stocker', 'photosynthese'],
    q: 'Cite trois dispositifs ou organismes qui stockent ou convertissent de l\'énergie chimique. Pour chacun, donne la conversion et dis si la transformation est spontanée ou forcée. Cite un enjeu sociétal.',
    r: 'Accumulateur en charge : énergie électrique en énergie chimique, transformation forcée. En décharge, c\'est l\'inverse, et c\'est spontané.<br>Pile à combustible : énergie chimique en énergie électrique, transformation spontanée.<br>Organisme chlorophyllien (photosynthèse) : énergie lumineuse en énergie chimique, transformation forcée.<br>Enjeux : stocker l\'électricité solaire ou éolienne, réduire les émissions de dioxyde de carbone, recycler les batteries.',
    pq: 'C\'est du cours à citer, sans calcul difficile. Commence par le tableau de l\'exercice « Comparer les dispositifs ».',
    app: ['electrolyse', 'module_4_cours', 'Cours : dispositifs de conversion et de stockage'], av: ['forcee'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'lire-demi-equation', palier: 1, min: 20, nom: 'Relier quantité d\'électrons et quantité formée avec une demi-équation',
    cours: 'page 3, II', ex: ['argent:question 2', 'rhodiage:question 3'],
    q: `On dépose du cuivre : ${n(`${Cu2} + 2 ${em} → Cu`)}. On échange 0,20 mol d'électrons. Quelle quantité de cuivre se forme ? Et pour ${n(`2 ${H2O} → ${O2} + 4 ${Hp} + 4 ${em}`)}, combien de dioxygène ?`,
    r: l(`n(Cu) = ${fr(ne, '2')} = 0,10 mol`, `n(${O2}) = ${fr(ne, '4')} = 0,050 mol`) + 'On divise par le nombre d\'électrons écrit dans la demi-équation.',
    pq: 'C\'est l\'étape où l\'on perd le plus de points : oublier de diviser par le nombre d\'électrons, ou multiplier.',
    app: ['electrolyse', 'module_3_questions', 'Questions : charge électrique et quantités de matière'], av: ['charge'] },
  { id: 'sens-electrons', palier: 1, min: 20, nom: 'Placer les bornes, le sens du courant et le sens des électrons',
    cours: 'page 2, I.1.c et I.2', ex: ['legender:question 2', 'recharger:question 3'],
    q: 'On observe une réduction à l\'électrode de gauche d\'un électrolyseur. À quelle borne du générateur est-elle reliée ? Dans quel sens vont les électrons dans les fils ? Et le courant ?',
    r: 'La réduction consomme des électrons : ils arrivent à l\'électrode de gauche, qui est la cathode.<br>Les électrons sortent de la borne négative du générateur : l\'électrode de gauche est reliée à cette borne.<br>Dans les fils, le courant va dans le sens contraire des électrons : il sort de la borne positive.',
    pq: 'Les sujets demandent presque toujours de compléter un schéma. C\'est le même raisonnement à chaque fois.',
    app: ['electrolyse', 'module_2_simulation', 'Simulateur : l\'électrolyseur'], av: ['electrolyseur'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'reactions', ref: '23.3', palier: 2, min: 35, nom: 'Écrire les réactions aux électrodes d\'un électrolyseur',
    cours: 'page 4, exemple 2', ex: ['eau', 'sulfate'],
    q: `On électrolyse une solution de bromure de zinc. Couples : ${n(Zn2 + ' / Zn')} et ${n('Br<sub>2</sub> / Br<sup>−</sup>')}. Il se forme du zinc et du dibrome. Écris les réactions aux électrodes et l'équation de la réaction.`,
    r: l(`Cathode : ${Zn2} + 2 ${em} → Zn (réduction)`, `Anode : 2 Br<sup>−</sup> → Br<sub>2</sub> + 2 ${em} (oxydation)`, `Bilan : ${Zn2} + 2 Br<sup>−</sup> → Zn + Br<sub>2</sub>`) + 'On part toujours des produits observés pour trouver le sens de chaque demi-équation.',
    pq: 'Tous les sujets sur l\'électrolyse le demandent, une fois l\'électrolyseur et ses bornes acquis.',
    app: ['electrolyse', 'module_2_questions', 'Questions : l\'électrolyseur'], av: ['electrolyseur', 'sens-electrons'] },
  { id: 'masse-volume', ref: '23.5', palier: 2, min: 60, nom: 'Relier durée, intensité et quantité formée (masse déposée, volume de gaz)',
    cours: 'pages 3 et 4, exemples 1 et 2', ex: ['argent', 'rhodiage', 'nickelage', 'etamage', 'dihydrogene', 'dichlore'],
    q: `Combien de temps faut-il pour déposer 1,27 g de cuivre avec un courant de 2,0 A ? Données : ${n(`${Cu2} + 2 ${em} → Cu`)} ; ${n('M(Cu) = 63,5 g·mol<sup>−1</sup>')} ; ${F}.`,
    r: l(`n(Cu) = ${fr('1,27', '63,5')} = 0,0200 mol`, `${ne} = 2 × 0,0200 = 0,0400 mol`, `Q = 0,0400 × 9,65 × ${p10('4')} = 3,86 × ${p10('3')} C`) + l(`Δt = ${fr('Q', 'I')}`, `Δt = 1,9 × ${p10('3')} s, soit environ 32 min`),
    pq: 'C\'est le calcul le plus fréquent du chapitre. Il enchaîne quatre étapes, dans un sens ou dans l\'autre.',
    app: ['electrolyse', 'module_3_questions', 'Questions : charge électrique et quantités de matière'], av: ['charge', 'lire-demi-equation'] },
  { id: 'sujet-metaux', palier: 2, min: 60, nom: 'Traiter un sujet type bac : déposer et récupérer des métaux',
    cours: 'parties I et II', ex: ['metaux'],
    q: 'Refais les questions 1, 5, 10 et 12 de l\'{metaux} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : les bornes du générateur, la durée de l\'argenture, celle de la dépollution, puis le coût comparé à la valeur du cuivre.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['electrolyse', 'module_5', 'Exercices guidés'], av: ['reactions', 'masse-volume'] },
  { id: 'sujet-station', palier: 2, min: 60, nom: 'Traiter un sujet type bac : respirer dans la station spatiale',
    cours: 'parties I, II et III', ex: ['station'],
    q: 'Refais les questions 2, 8, 9 et 14 de l\'{station} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : les demi-équations, la charge électrique, l\'intensité, puis le réactif limitant du recyclage.',
    pq: 'Un sujet complet sur l\'électrolyse de l\'eau, avec le gaz parfait : on le garde pour quand les indispensables sont acquis.',
    app: null, av: ['forcee', 'reactions', 'masse-volume', 'dispositifs'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-hydrogene', palier: 3, min: 60, nom: 'Traiter un sujet long : l\'hydrogène, du vent à la route',
    cours: 'tout le chapitre, plus gaz parfait et rendements', ex: ['hydrogene'],
    q: 'Refais les questions 4, 6, 7 et 13 de l\'{hydrogene} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la quantité d\'électrons pour un plein, le rendement de l\'électrolyse, le volume du réservoir, puis la comparaison des deux voitures.',
    pq: 'Il faut enchaîner des rendements, comparer et argumenter : ce sujet suppose que tout le chapitre est solide.',
    app: null, av: ['forcee', 'reactions', 'masse-volume', 'dispositifs'] },
  { id: 'sujet-piscine', palier: 3, min: 60, nom: 'Traiter un sujet long sur plusieurs chapitres : le chlore d\'une piscine',
    cours: 'parties I et II, plus acides, cinétique, titrage et fluides', ex: ['piscine'],
    q: 'Refais les questions 3, 5, 8 et 13 de l\'{piscine} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le bilan de l\'électrolyseur, la durée de fonctionnement, le pourcentage de la forme acide, puis la concentration de la solution commerciale.',
    pq: 'Ce sujet demande aussi quatre autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['reactions', 'masse-volume'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'forcee', 'electrolyseur', 'charge', 'dispositifs',
  'lire-demi-equation', 'sens-electrons',
  'reactions', 'masse-volume',
  'sujet-hydrogene'
];

PARCOURS.lancer({
  titre: 'Électrolyse', chapitre: 'Chimie, Tle spé, chapitre 23', numero: 23,
  cle: 'electrolyse-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
