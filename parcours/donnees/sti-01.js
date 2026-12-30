/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 1 : énergie et puissance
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
  ['rendement', 'Calculer un rendement'],
  ['rendement-unites', 'Rendement : attention aux unités'],
  ['perceuse', 'Moteur de perceuse'],
  ['energie-duree', 'Énergie, puissance et durée'],
  ['graphique', 'Lire une puissance sur un graphique'],
  ['derivee', 'Puissance instantanée et dérivée'],
  ['aire', 'Énergie et aire sous la courbe'],
  ['step', 'Station de pompage (STEP)'],
  ['voiture', 'Recharge d\'une voiture électrique'],
  ['eolienne', 'Éolienne et stockage'],
  ['ascenseur', 'Ascenseur d\'un immeuble']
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
  { id: 'formes', ref: '1.1', palier: 0, min: 10, nom: 'Connaître les formes d\'énergie et compléter une chaîne énergétique',
    cours: 'page 1, « Rendement, schéma de conversion d\'énergie »', ex: ['perceuse:question a'],
    q: 'Cite les six formes d\'énergie du cours. Donne la forme d\'énergie à l\'entrée et la forme utile à la sortie d\'un moteur électrique. Sous quelle forme part l\'énergie perdue ?',
    r: 'Chimique, électrique, solaire, mécanique, thermique, nucléaire.<br>Moteur : énergie électrique à l\'entrée, énergie mécanique à la sortie. L\'énergie perdue part sous forme thermique.',
    pq: 'C\'est du vocabulaire de base, et presque tous les exercices sur l\'énergie commencent par là.',
    app: ['energie-puissance', 'module_1_cours', 'Cours : rendement et schéma de conversion'], av: [] },
  { id: 'rendement', ref: '1.2', palier: 0, min: 20, nom: 'Connaître l\'expression du rendement en fonction de l\'énergie (ou de la puissance) utile et de l\'énergie (ou de la puissance) absorbée',
    cours: 'page 1, « Rendement, schéma de conversion d\'énergie »', ex: ['rendement', 'rendement-unites'],
    q: 'Un moteur absorbe 200 W et fournit 150 W. Écris l\'expression du rendement, puis calcule-le. Peut-il dépasser 1 ?',
    r: `${l(`η = ${fr('P<sub>u</sub>', 'P<sub>a</sub>')}`, `η = ${fr('150', '200')}`, 'η = 0,75, soit 75 %')}Le rendement n'a pas d'unité. Il ne dépasse jamais 1 : un appareil ne fournit pas plus d'énergie qu'il n'en reçoit.`,
    pq: 'C\'est une formule du cours, qui revient dans beaucoup d\'autres chapitres.',
    app: ['energie-puissance', 'module_1_cours', 'Cours : rendement et schéma de conversion'], av: ['formes'] },
  { id: 'pertes', ref: '1.3', palier: 0, min: 10, nom: 'Connaître l\'expression de la puissance perdue en fonction de la puissance absorbée et de la puissance utile',
    cours: 'page 1, « Rendement, schéma de conversion d\'énergie »', ex: ['rendement:question a'],
    q: 'Un moteur absorbe 200 W et fournit 150 W. Calcule la puissance perdue. Que devient-elle ?',
    r: `${l('P<sub>perdue</sub> = P<sub>a</sub> − P<sub>u</sub>', 'P<sub>perdue</sub> = 200 − 150', 'P<sub>perdue</sub> = 50 W')}Elle échauffe le moteur et l'air autour de lui.`,
    pq: 'C\'est une formule du cours, très rapide à apprendre. Elle dit que l\'énergie ne disparaît pas.',
    app: ['energie-puissance', 'module_1_questions', 'Questions : le rendement'], av: [] },
  { id: 'energie-puissance', ref: '1.4', palier: 0, min: 20, nom: 'Connaître l\'expression de l\'énergie en fonction de la puissance et de la durée',
    cours: 'page 1, « Calcul de la puissance », puis « Calcul de l\'énergie »', ex: ['energie-duree:questions a et b', 'graphique:questions a et b'],
    q: 'Un radiateur de 1,5 kW fonctionne pendant 4,0 h. Calcule l\'énergie consommée. Quelles unités vont ensemble dans la formule ?',
    r: `${l('E = P × Δt', 'E = 1,5 × 4,0', 'E = 6,0 kWh')}Les unités vont par trois : J, W et s ; ou kWh, kW et h ; ou Wh, W et h.`,
    pq: 'C\'est une formule du cours, utilisée dans presque tous les sujets.',
    app: ['energie-puissance', 'module_2_cours', 'Cours : puissance moyenne et instantanée'], av: [] },
  { id: 'puissance-instantanee', ref: '1.6', palier: 0, min: 20, nom: 'Connaître l\'expression de la puissance instantanée en fonction de l\'énergie',
    cours: 'page 1, « Puissance instantanée »', ex: ['graphique:question c', 'derivee'],
    q: 'L\'énergie fournie par un moteur, en joules, s\'écrit E(t) = 5t<sup>2</sup> + 10t. Trouve l\'expression de la puissance, puis calcule-la à t = 2,0 s.',
    r: `${l(`P(t) = ${fr('dE', 'dt')}`, 'P(t) = 10t + 10', 'P(2,0) = 10 × 2,0 + 10', 'P(2,0) = 30 W')}`,
    pq: 'C\'est une définition du cours. Elle relie la puissance à la dérivée vue en maths.',
    app: ['energie-puissance', 'module_2_cours', 'Cours : puissance moyenne et instantanée'], av: ['energie-puissance'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'convertir', ref: '1.5', palier: 1, min: 15, nom: 'Convertir une énergie entre J, Wh et kWh',
    cours: 'page 1, unités sous les formules', ex: ['energie-duree:questions b et c'],
    q: 'Convertis 2,5 kWh en joules, puis 7,2 MJ en kWh.',
    r: `1 kWh correspond à 1000 W pendant 3600 s.${l('1 kWh = 1000 × 3600 = 3,6 × 10<sup>6</sup> J', '2,5 × 3,6 × 10<sup>6</sup> = 9,0 × 10<sup>6</sup> J', `${fr('7,2 × 10<sup>6</sup>', '3,6 × 10<sup>6</sup>')} = 2,0 kWh`)}`,
    pq: 'C\'est un geste de base : une mauvaise unité rend faux un calcul qui était bien parti.',
    app: ['energie-puissance', 'module_3_questions', 'Questions : calcul de l\'énergie'], av: ['energie-puissance'] },
  { id: 'isoler', palier: 1, min: 25, nom: 'Isoler une grandeur dans les formules du rendement et de l\'énergie, puis la calculer',
    cours: 'page 1, « Rendement » et « Calcul de la puissance »', ex: ['perceuse:questions b et c', 'energie-duree:questions d et e'],
    q: 'Une pompe de rendement 0,80 doit fournir 400 W. Calcule la puissance absorbée. Combien de temps peut-elle fonctionner avec 2,0 kWh ?',
    r: `${l(`η = ${fr('P<sub>u</sub>', 'P<sub>a</sub>')} donc P<sub>a</sub> = ${fr('P<sub>u</sub>', 'η')}`, `P<sub>a</sub> = ${fr('400', '0,80')}`, 'P<sub>a</sub> = 500 W')}${l(`E = P × Δt donc Δt = ${fr('E', 'P')}`, `Δt = ${fr('2,0 × 10<sup>3</sup>', '500')}`, 'Δt = 4,0 h')}`,
    pq: 'C\'est le geste de base : les sujets demandent rarement la grandeur directement donnée par la formule.',
    app: ['energie-puissance', 'module_1_questions', 'Questions : le rendement'], av: ['rendement', 'energie-puissance', 'convertir'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'aire', ref: '1.7', palier: 2, min: 20, nom: 'Calculer une énergie avec l\'aire sous la courbe de la puissance en fonction du temps',
    cours: 'page 1, « Si la puissance n\'est pas constante »', ex: ['aire'],
    q: 'La puissance d\'un moteur passe régulièrement de 0 à 600 W en 10 s, puis reste à 600 W pendant 20 s. Calcule l\'énergie fournie en tout.',
    r: `L'énergie est l'aire sous la courbe : un triangle, puis un rectangle.${l(`E<sub>1</sub> = ${fr('10 × 600', '2')} = 3000 J`, 'E<sub>2</sub> = 20 × 600 = 12000 J', 'E = 3000 + 12000 = 15000 J')}`,
    pq: 'C\'est une lecture de graphique que l\'on retrouve dans des sujets, une fois la formule de l\'énergie connue.',
    app: ['energie-puissance', 'module_3_cours', 'Cours : calcul de l\'énergie'], av: ['energie-puissance'] },
  { id: 'sujet-voiture', palier: 2, min: 40, nom: 'Traiter un sujet type bac : la recharge d\'une voiture électrique',
    cours: 'page 1 en entier', ex: ['voiture'],
    q: 'Refais les questions 2, 3 et 5 de l\'{voiture} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : l\'aire sous la courbe découpée en morceaux, le rendement appliqué dans le bon sens, puis la proportionnalité entre énergie et distance.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['energie-puissance', 'module_3_questions', 'Questions : calcul de l\'énergie'], av: ['isoler', 'convertir', 'aire'] },
  { id: 'sujet-eolienne', palier: 2, min: 35, nom: 'Traiter un sujet type bac : une éolienne et son stockage',
    cours: 'page 1 en entier', ex: ['eolienne'],
    q: 'Une chaîne comporte deux convertisseurs, de rendements 0,50 et 0,80. Calcule le rendement total. Refais ensuite la question 5 de l\'{eolienne}.',
    r: `${l('η = 0,50 × 0,80', 'η = 0,40')}Pour la question 5, compare avec la correction : on dérive E(t), puis on remplace t.`,
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['energie-puissance', 'module_1_questions', 'Questions : le rendement'], av: ['formes', 'isoler', 'puissance-instantanee'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'step', palier: 3, min: 25, nom: 'Étudier un stockage d\'énergie avec deux conversions : la station de pompage',
    cours: 'page 1, « Rendement »', ex: ['step'],
    q: 'Un stockage a un rendement de 80 % à la charge et de 90 % à la décharge. Quelle énergie récupère-t-on pour 100 kWh consommés ? À quoi sert ce stockage ?',
    r: `${l('E = 100 × 0,80 × 0,90', 'E = 72 kWh')}On consomme quand l'électricité est abondante et on restitue quand elle manque : le but n'est pas de produire de l'énergie.`,
    pq: 'Il faut enchaîner deux rendements dans des sens différents et interpréter le résultat : cela demande du recul.',
    app: ['energie-puissance', 'module_1_simulation', 'Activité : stocker de l\'énergie en plein air'], av: ['isoler'] },
  { id: 'sujet-ascenseur', palier: 3, min: 45, nom: 'Traiter un sujet long : l\'ascenseur d\'un immeuble',
    cours: 'page 1 en entier', ex: ['ascenseur'],
    q: 'Refais les questions 2, 5 et 6 de l\'{ascenseur} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : les aires morceau par morceau, le rendement en fin de calcul, puis la conversion en kWh pour une année.',
    pq: 'Ce sujet enchaîne beaucoup d\'étapes : il suppose que tout le reste est solide.',
    app: null, av: ['aire', 'convertir', 'isoler'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['formes', 'rendement', 'energie-puissance', 'isoler', 'convertir', 'aire', 'sujet-eolienne', 'step'];

PARCOURS.lancer({
  titre: 'Énergie et puissance', chapitre: 'Physique, Tle STI2D, chapitre 1', numero: 1,
  cle: 'energie-puissance-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
