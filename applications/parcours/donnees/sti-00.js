/* ============================================================
   Parcours de travail, Tle STI2D : compétences transversales du bac
   Compétences demandées dans les sujets mais sans chapitre à elles (chapitre 0 de docs/competences-sti2d).
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l, fr, rac } = PARCOURS;      // n : ne se coupe pas ; l : un calcul par ligne ; fr : fraction ; rac : racine carrée

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : pris dans les feuilles progressives des chapitres (énoncé et correction en PDF).
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent, repère affiché, PDF]
   Si un exercice change de place dans sa feuille : corriger ici son numéro.
   Contrôle : python3 parcours/verifier.py (titre et numéro comparés avec docs/competences-sti2d/feuilles.txt)
   ------------------------------------------------------------ */
const ex = (nom, titre, chap, num) => {
  const f = `../exercices-sti2d/chap${String(chap).padStart(2, '0')}-`;
  return [nom, titre, '', `Chapitre ${chap}, exercice ${num}`, { enonce: f + 'exercices.pdf', correction: f + 'correction.pdf' }];
};
const EXERCICES = [
  ex('puissance', 'Puissance instantanée et dérivée', 1, 6),
  ex('aire', 'Énergie et aire sous la courbe', 1, 7),
  ex('pompe', 'Contrôle d\'un moteur de pompe', 3, 10),
  ex('camion', 'Camion frigorifique', 5, 9),
  ex('acceleration', 'Accélération et dérivée', 6, 4),
  ex('parachute', 'Descente en parachute', 6, 9),
  ex('sous-marin', 'Sous-marin d\'exploration', 9, 8),
  ex('toiture', 'Toiture photovoltaïque', 10, 9),
  ex('duree', 'Calculer une durée', 12, 7),
  ex('pirogue', 'Dater une pirogue', 12, 9),
  ex('ph', 'Évolution du pH', 16, 4)
];

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   palier : 0 indispensable à savoir, 1 indispensable à savoir faire, 2 réussir au bac, 3 aller plus loin.
            Avec un ref, le palier affiché suit le niveau validé dans docs/competences-sti2d (1 à 4)
   ref    : numéro dans docs/competences-sti2d (donne la fréquence au bac)
   min    : durée estimée ; cours : endroit du cours papier, quand il y en a un ; ex : 'exercice' ou 'exercice:questions'
            ([] si aucun exercice papier ne la travaille : la compétence reste affichée)
   q, r   : question « Vérifie-toi » et réponse. Ne JAMAIS écrire dans nom, q ou pq la formule à connaître
            (celle que l'énoncé du bac donne peut être montrée).
   site   : cours et exercices dans une application du site, à la place du cadre « Sur papier »
   pq     : pourquoi ce palier (affiché après le tri) ; app : page du site en complément ; av : à savoir avant
   Dans q et r, {nom-exercice} écrit « chapitre 6, exercice 9 » avec le bon numéro.
   ------------------------------------------------------------ */
// compétences de 1re : à travailler dans le chapitre de rappels du site. [page, texte du lien, précision]
const rappels = (...pages) => ({ titre: 'rappels de 1ère STI2D', dossier: 'rappels-1ere-sti2d', pages });
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'pictogrammes', ref: '0.8', palier: 0, min: 15, nom: 'Connaître les pictogrammes de sécurité',
    ex: [], site: rappels(['module_2_cours', 'Cours : les pictogrammes de sécurité'], ['module_2_questions', 'Questions'], ['module_3', 'Exercices', 'sujet de bac A : le kérosène']),
    q: 'Que signifie chaque pictogramme : une flamme seule, une flamme au-dessus d\'un cercle, une tête de mort, un point d\'exclamation, un buste étoilé ? Quelles précautions prends-tu avec un produit qui porte la flamme seule et le point d\'exclamation ?',
    r: 'Flamme seule : inflammable.<br>Flamme au-dessus d\'un cercle : comburant, il fait brûler les autres produits.<br>Tête de mort : toxicité aiguë.<br>Point d\'exclamation : nocif ou irritant.<br>Buste étoilé : danger pour la santé, effets graves souvent à long terme.<br>Précautions : loin de toute flamme et de toute source de chaleur, avec une blouse, des gants et des lunettes, dans un local aéré ou sous une hotte.',
    pq: 'C\'est à connaître par cœur : la question est sans calcul et revient souvent.',
    app: null, av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'appareils', ref: '0.4', palier: 1, min: 15, nom: 'Placer ou reconnaître un voltmètre et un ampèremètre (borne COM)',
    ex: ['toiture:question 2'],
    q: 'Tu veux mesurer la tension aux bornes d\'une lampe et l\'intensité qui la traverse, avec deux multimètres. Comment branches-tu chaque appareil ? De quel côté mets-tu la borne COM pour lire des valeurs positives ?',
    r: 'Voltmètre : en dérivation aux bornes de la lampe, bornes V et COM.<br>Ampèremètre : en série avec la lampe, bornes A et COM. Le courant entre par A et sort par COM.<br>Pour les deux, COM est du côté de la borne − du générateur. Branché à l\'envers, l\'appareil affiche une valeur négative.',
    pq: 'C\'est un geste de base : il sert dans tous les sujets avec un circuit électrique.',
    app: ['montage-electrique', 'module_3_manip', 'Manipulation : brancher un multimètre'], av: [] },
  { id: 'comparer', ref: '0.3', palier: 1, min: 15, nom: 'Comparer une mesure à une référence en nombre d\'incertitudes-types',
    ex: ['camion:question 4', 'sous-marin:question 7', 'pirogue:question 7'],
    q: `Un groupe mesure la capacité thermique massique de l'eau : ${n('4,05 kJ·kg<sup>−1</sup>·K<sup>−1</sup>')}, avec une incertitude-type de ${n('0,08 kJ·kg<sup>−1</sup>·K<sup>−1</sup>')}. La valeur de référence est ${n('4,18 kJ·kg<sup>−1</sup>·K<sup>−1</sup>')}. À combien d'incertitudes-types est l'écart ? Conclus.`,
    r: `${l('écart = 4,18 − 4,05', 'écart = 0,13 kJ·kg<sup>−1</sup>·K<sup>−1</sup>')}On compte cet écart en incertitudes-types :${l(`z = ${fr('0,13', '0,08')}`, 'z = 1,6')}L'écart est inférieur à 2 incertitudes-types : la mesure est compatible avec la référence.`,
    pq: 'C\'est court, toujours la même méthode, et les sujets le demandent souvent.',
    app: ['incertitudes-TSTI2D', 'module_5a_cours', 'Cours : l\'écart en nombre d\'incertitudes-types'], av: [] },
  { id: 'deriver', ref: '0.11', palier: 1, min: 25, nom: 'Dériver ou intégrer une fonction dans un problème de physique',
    cours: 'chapitre 1, page 1, « Puissance instantanée » ; chapitre 6, page 1, « Accélération »',
    ex: ['puissance', 'acceleration', 'aire'],
    q: `L'énergie fournie par un moteur est ${n('E(t) = 3 t<sup>2</sup> + 50 t')} (en joules, t en secondes). Calcule sa puissance à ${n('t = 10 s')}.<br>Un véhicule a une vitesse v(t) = 2 t + 3 (en m·s<sup>−1</sup>). Quelle distance parcourt-il entre 0 et ${n('4 s')} ?`,
    r: `La puissance est la dérivée de l'énergie :${l('P(t) = 6 t + 50', 'P(10) = 6 × 10 + 50', 'P(10) = 110 W')}La distance est l'intégrale de la vitesse. Une primitive de 2 t + 3 est t<sup>2</sup> + 3 t :${l('d = (4<sup>2</sup> + 3 × 4) − 0', 'd = 28 m')}`,
    pq: 'C\'est un geste de maths à faire sans aide : les exercices communs de maths et de physique s\'appuient dessus.',
    app: ['principe-dynamique', 'module_3b_cours', 'Cours : dériver la vitesse'], av: [] },
  { id: 'exponentielle', ref: '0.7', palier: 1, min: 25, nom: 'Résoudre une équation avec ln ou l\'exponentielle dans un problème de physique',
    cours: 'chapitre 12, page 2, « Pour calculer t quand on connaît N »',
    ex: ['duree', 'pirogue:question 6'],
    q: 'Un café refroidit : T(t) = 20 + 60 e<sup>−0,05 t</sup> (en °C, t en minutes). Au bout de combien de temps est-il à 40 °C ?',
    r: `On isole l'exponentielle, puis on applique ln :${l('20 + 60 e<sup>−0,05 t</sup> = 40', '60 e<sup>−0,05 t</sup> = 20', `e<sup>−0,05 t</sup> = ${fr('20', '60')}`, `−0,05 t = ln(${fr('20', '60')})`, `t = ${fr(`ln(${fr('20', '60')})`, '−0,05')}`, 't = 22 min')}`,
    pq: 'C\'est la méthode pour trouver une durée ou une date : les sujets la demandent très régulièrement.',
    app: ['radioactivite', 'module_5b_cours', 'Cours : isoler t avec ln'], av: [] },
  { id: 'limite', ref: '0.6', palier: 1, min: 15, nom: 'Calculer une limite et l\'interpréter en physique',
    ex: ['parachute:questions 6 et 7'],
    q: 'Un café refroidit : T(t) = 20 + 60 e<sup>−0,05 t</sup> (en °C, t en minutes). Calcule la limite de T quand t tend vers +∞. Que représente cette valeur ?',
    r: 'L\'exposant −0,05 t tend vers −∞, donc e<sup>−0,05 t</sup> tend vers 0.<br>60 e<sup>−0,05 t</sup> tend aussi vers 0, donc T(t) tend vers 20.<br>Au bout d\'un temps très long, le café est à 20 °C : c\'est la température de la pièce.',
    pq: 'Le calcul est court. La phrase qui dit ce que représente la limite rapporte des points.',
    app: ['circuit-rc', 'module_3_maths_cours', 'Cours de Tle spé : équation différentielle et exponentielle'], av: [] },
  { id: 'equation-diff', ref: '0.5', palier: 1, min: 30, nom: 'Résoudre une équation différentielle du premier ordre dans un problème de physique',
    ex: ['parachute:question 3'],
    q: `Un parachutiste ouvre son parachute ({parachute}). On prend sa vitesse nulle à t = 0 et elle vérifie ${n('v′ = −2,0 v + 9,81')}. Trouve l'expression de v en fonction du temps.`,
    r: `L'équation est de la forme y′ = a y + b, avec a = −2,0 et b = 9,81. Ses solutions sont :${l(`v(t) = A e<sup>−2,0 t</sup> − ${fr('9,81', '−2,0')}`, 'v(t) = A e<sup>−2,0 t</sup> + 4,9')}À t = 0, la vitesse est nulle :${l('A + 4,9 = 0', 'A = −4,9')}Donc :${l('v(t) = −4,9 e<sup>−2,0 t</sup> + 4,9')}Vérifie sur le graphique de l'exercice : la vitesse tend bien vers ${n('4,9 m·s<sup>−1</sup>')}.`,
    pq: 'C\'est la partie la plus fréquente des exercices communs de maths et de physique, toujours avec la même méthode.',
    app: ['circuit-rc', 'module_3_maths_cours', 'Cours de Tle spé : équation différentielle et exponentielle'], av: ['deriver'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'notice', ref: '0.1', palier: 2, min: 20, nom: 'Calculer une incertitude-type à partir de la précision donnée par une notice et écrire le résultat',
    ex: ['pompe:questions 4 et 5'],
    q: `Un ampèremètre affiche ${n('5,26 A')}. Notice : Δ = 1,0 % de la valeur lue + 2 fois la résolution (${n('0,01 A')}). L'énoncé donne u = ${fr('Δ', rac('3'))}. Calcule l'incertitude-type et écris le résultat.`,
    r: `${l(`Δ = ${fr('1,0', '100')} × 5,26 + 2 × 0,01`, 'Δ = 0,0726 A')}${l(`u(I) = ${fr('0,0726', rac('3'))}`, 'u(I) = 0,042 A')}On garde deux chiffres significatifs pour u, et la même dernière décimale pour I :${l('I = 5,260 A, avec u(I) = 0,042 A')}`,
    pq: 'La formule est donnée : il faut surtout bien lire la notice. À travailler une fois les bases acquises.',
    app: ['incertitudes-TSTI2D', 'module_3b_cours', 'Cours : la notice d\'un appareil'], av: [] },
  { id: 'serie', ref: '0.2', palier: 2, min: 20, nom: 'Calculer une moyenne, un écart-type et l\'incertitude-type d\'une série de mesures',
    ex: [],
    q: `Cinq groupes mesurent la même durée : ${n('1,41 s')} ; ${n('1,44 s')} ; ${n('1,42 s')} ; ${n('1,45 s')} ; ${n('1,43 s')}. Avec ta calculatrice, donne la moyenne et l'écart-type, puis calcule l'incertitude-type de la moyenne.`,
    r: `La calculatrice donne :${l('moyenne = 1,43 s', 's = 0,0158 s')}Prends l'écart-type s (ou Sx), le plus grand des deux affichés.<br>Pour la moyenne de 5 mesures :${l(`u = ${fr('s', rac('5'))}`, `u = ${fr('0,0158', rac('5'))}`, 'u = 0,0071 s')}Résultat :${l('t = 1,4300 s, avec u(t) = 0,0071 s')}`,
    pq: 'Tout se fait à la calculatrice, mais il faut connaître ses menus : entraîne-toi avant l\'épreuve.',
    app: ['incertitudes-TSTI2D', 'module_2_cours', 'Cours : moyenne, écart-type, incertitude de type A'], av: [] },
  { id: 'groupes', ref: '0.9', palier: 2, min: 10, nom: 'Reconnaître un groupe caractéristique (programme de 1re)',
    ex: [], site: rappels(['module_1_cours', 'Cours : les groupes caractéristiques'], ['module_1_questions', 'Questions'], ['module_3', 'Exercices', 'exemples 1 à 4 et sujet de bac B : le propylène glycol']),
    q: `Nomme le groupe caractéristique et la famille de chaque molécule : ${n('CH<sub>3</sub>−CH<sub>2</sub>−OH')} et ${n('CH<sub>3</sub>−COOH')}. Combien de groupes caractéristiques contient le propylène glycol ${n('CH<sub>3</sub>−CH(OH)−CH<sub>2</sub>−OH')} ?`,
    r: `${n('CH<sub>3</sub>−CH<sub>2</sub>−OH')} : groupe hydroxyle −OH, famille des alcools.<br>${n('CH<sub>3</sub>−COOH')} : groupe carboxyle −COOH, famille des acides carboxyliques.<br>Le propylène glycol a deux groupes hydroxyle.`,
    pq: 'C\'est un souvenir de 1re, vite revu, qui ne tombe que dans quelques sujets.',
    app: null, av: [] },
  { id: 'dilution', ref: '0.10', palier: 2, min: 20, nom: 'Préparer ou calculer une dilution',
    ex: ['ph:question c'],
    q: `Tu disposes d'une solution à ${n('0,50 mol·L<sup>−1</sup>')}. Tu veux préparer ${n('100 mL')} de solution à ${n('0,050 mol·L<sup>−1</sup>')}. Quel volume prélèves-tu ? Avec quelle verrerie ?`,
    r: `La quantité de matière prélevée se retrouve dans la solution préparée :${l('C<sub>mère</sub> × V<sub>mère</sub> = C<sub>fille</sub> × V<sub>fille</sub>', `V<sub>mère</sub> = ${fr('C<sub>fille</sub> × V<sub>fille</sub>', 'C<sub>mère</sub>')}`, `V<sub>mère</sub> = ${fr('0,050 × 100', '0,50')}`, 'V<sub>mère</sub> = 10 mL')}On prélève 10 mL avec une pipette jaugée, on les verse dans une fiole jaugée de 100 mL, on complète avec de l'eau distillée jusqu'au trait de jauge, puis on agite.`,
    pq: 'Peu de sujets le demandent, mais le protocole est toujours le même.',
    app: ['dilution', '../index', 'Simulateur : dilution d\'une solution'], av: [] },
  { id: 'protocole', ref: '0.12', palier: 2, min: 25, nom: 'Proposer un protocole ou une démarche expérimentale',
    ex: ['toiture:question 2'],
    q: `Tu disposes d'une bouilloire, d'un wattmètre, d'un chronomètre, d'une balance et d'un thermomètre. Propose un protocole pour mesurer le rendement de la bouilloire. La capacité thermique massique de l'eau est donnée.`,
    r: 'Peser l\'eau, puis la verser dans la bouilloire.<br>Mesurer la température initiale de l\'eau.<br>Mettre en marche, déclencher le chronomètre et relever la puissance au wattmètre.<br>Arrêter avant l\'ébullition, relever la durée et la température finale après avoir agité.<br>Calculer l\'énergie reçue par l\'eau, avec sa masse et l\'écart de température.<br>Calculer l\'énergie électrique consommée, avec la puissance et la durée.<br>Diviser la première par la seconde.<br>Un bon protocole dit ce qu\'on mesure, avec quel appareil, et ce qu\'on calcule ensuite.',
    pq: 'Il n\'y a pas de réponse toute faite : c\'est plus facile quand le cours des chapitres est connu.',
    app: ['incertitudes-TSTI2D', 'module_4b_cours', 'Cours : sources d\'erreur, améliorer un protocole'], av: ['appareils'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE (« Où en es-tu ? »), prises parmi les compétences
   ------------------------------------------------------------ */
const TEST = ['pictogrammes', 'appareils', 'comparer', 'exponentielle', 'equation-diff', 'notice', 'serie'];

PARCOURS.lancer({
  titre: 'Compétences transversales', chapitre: 'Bac Tle STI2D, compétences utiles dans plusieurs chapitres', numero: 0,
  cle: 'transversales-sti2d-parcours',      // suivi gardé dans le navigateur
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
