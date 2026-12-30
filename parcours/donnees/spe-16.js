/* ============================================================
   Parcours de travail, Tle spé, chapitre 16 : transformations nucléaires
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
  ['composition', 'Noyau et isotopes – Composition'],
  ['stabilite', 'Noyau et isotopes – Stabilité'],
  ['lire-diagramme', 'Diagramme (N, Z) – Lire le diagramme'],
  ['noyau-fils', 'Diagramme (N, Z) – Trouver le noyau fils'],
  ['completer', 'Lois de conservation – Compléter des équations'],
  ['ecrire', 'Lois de conservation – Écrire des équations'],
  ['types', 'Types de radioactivité – Reconnaître'],
  ['successives', 'Types de radioactivité – Désintégrations successives'],
  ['excite', 'Rayonnement gamma – Noyau excité'],
  ['longueur-gamma', 'Rayonnement gamma – Longueur d\'onde'],
  ['activite', 'Activité – Calculer A et N'],
  ['radium', 'Activité – Le radium de Marie Curie'],
  ['demonstration', 'Loi de décroissance – Démonstration à connaître'],
  ['calculs', 'Loi de décroissance – Calculs'],
  ['demi-graphique', 'Demi-vie – Lecture graphique'],
  ['demi-relation', 'Demi-vie – Relation avec la constante radioactive'],
  ['tombe', 'Datation – Bois d\'une tombe égyptienne'],
  ['choisir-noyau', 'Datation – Choisir le bon noyau'],
  ['scintigraphie', 'Applications médicales – Scintigraphie'],
  ['thyroide', 'Applications médicales – Traiter la thyroïde'],
  ['ecrans', 'Protection – Écrans et comportements'],
  ['irradiation', 'Protection – Irradiation et contamination'],
  ['radon', 'Le radon dans les maisons'],
  ['otzi', 'Ötzi, l\'homme des glaces'],
  ['tep', 'La tomographie par émission de positons'],
  ['curiosity', 'Curiosity, un robot nucléaire sur Mars']
];

/* Écritures répétées */
const demi = 't<sub>1/2</sub>', N0 = 'N<sub>0</sub>', A0 = 'A<sub>0</sub>', elt = 'e<sup>−λ×t</sup>', dN = fr('dN', 'dt');
const bm = 'β<sup>−</sup>', bp = 'β<sup>+</sup>';
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10
// symbole d'un noyau : A au-dessus de Z, devant le symbole
const nuc = (A, Z, X) => `<span class="nw"><span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:right;font-size:.7em;line-height:1.15;margin-right:1px"><span>${A}</span><span>${Z}</span></span>${X}</span>`;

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
  { id: 'noyau', ref: '16.1', palier: 0, min: 15, nom: 'Donner la composition d\'un noyau et reconnaître des isotopes',
    cours: 'page 1, I.1 et I.2', ex: ['composition', 'stabilite'],
    q: `Donne la composition du noyau ${nuc(60, 27, 'Co')}. Définis des isotopes. Le noyau ${nuc(59, 27, 'Co')} est-il un isotope du premier ?`,
    r: '27 protons.' + l('Neutrons : 60 − 27 = 33') + 'Des isotopes ont le même nombre de protons, mais des nombres de nucléons différents.<br>Oui : les deux noyaux ont 27 protons.',
    pq: 'C\'est la définition de départ : sans elle, on ne peut pas écrire une équation nucléaire.',
    app: ['transformations-nucleaires', 'module_1a_cours', 'Cours : constitution du noyau, isotopes'], av: [] },
  { id: 'types', ref: '16.3', palier: 0, min: 25, nom: `Connaître les types de radioactivité α, ${bm}, ${bp} et γ`,
    cours: 'page 2, I.4', ex: ['types', 'excite', 'longueur-gamma'],
    q: `Donne le nom et le symbole de la particule émise pour les radioactivités α, ${bm} et ${bp}. Qu'est-ce que le rayonnement γ et d'où vient-il ?`,
    r: `α : noyau d'hélium ${nuc(4, 2, 'He')}.<br>${bm} : électron ${nuc(0, '−1', 'e')}.<br>${bp} : positon ${nuc(0, 1, 'e')}.<br>γ : onde électromagnétique très énergétique, émise quand le noyau fils, formé dans un état excité, se désexcite.`,
    pq: 'C\'est à connaître par cœur : l\'énoncé donne le type, et c\'est à toi de savoir quelle particule écrire.',
    app: ['transformations-nucleaires', 'module_2a_cours', 'Cours : les types de radioactivité'], av: [] },
  { id: 'activite', ref: '16.5', palier: 0, min: 25, nom: 'Connaître l\'expression de l\'activité en fonction du nombre de noyaux',
    cours: 'page 3, II.1, et page 4, II.2', ex: ['activite', 'radium'],
    q: `Définis l'activité et donne son unité. Exprime-la en fonction du nombre de noyaux. Calcule-la pour ${n('3,0 × ' + p10('15'))} noyaux de constante radioactive ${n('1,0 × ' + p10('−6') + ' s<sup>−1</sup>')}.`,
    r: 'C\'est le nombre moyen de désintégrations par seconde. Elle s\'exprime en becquerels (Bq).' + l('A = λ × N', `A = 1,0 × ${p10('−6')} × 3,0 × ${p10('15')}`, `A = 3,0 × ${p10('9')} Bq`),
    pq: 'C\'est une définition et une formule du cours. L\'équation différentielle de la décroissance s\'appuie dessus.',
    app: ['transformations-nucleaires', 'module_3a_cours', 'Cours : désintégration aléatoire et activité'], av: [] },
  { id: 'loi', ref: '16.7', palier: 0, min: 20, nom: 'Connaître et utiliser la loi de décroissance radioactive',
    cours: 'page 4, II.2', ex: ['calculs'],
    q: `Donne l'expression du nombre de noyaux restants en fonction du temps. Un échantillon contient ${n('4,0 × ' + p10('15'))} noyaux, de constante radioactive ${n('0,10 jour<sup>−1</sup>')}. Combien en reste-t-il au bout de 7,0 jours ?`,
    r: l(`N(t) = ${N0} × ${elt}`, `N = 4,0 × ${p10('15')} × e<sup>−0,10×7,0</sup>`, `N = 2,0 × ${p10('15')}`) + 'La durée et la constante radioactive doivent être dans des unités qui vont ensemble (ici, le jour).',
    pq: 'C\'est la loi centrale du chapitre : la demi-vie et la datation viennent d\'elle.',
    app: ['transformations-nucleaires', 'module_3b_cours', 'Cours : équation différentielle et solution'], av: [] },
  { id: 'demi-vie', ref: '16.8', palier: 0, min: 25, nom: 'Définir la demi-vie, la lire et la relier à la constante radioactive',
    cours: 'page 4, II.3', ex: ['demi-graphique:question 1', 'demi-relation'],
    q: 'Définis la demi-vie. À partir de la loi de décroissance, trouve son expression en fonction de la constante radioactive.',
    r: 'C\'est la durée au bout de laquelle la moitié des noyaux radioactifs présents au départ s\'est désintégrée.' + l(`${fr(N0, '2')} = ${N0} × e<sup>−λ×t<sub>1/2</sub></sup>`, `ln(${fr('1', '2')}) = −λ × ${demi}`, `${demi} = ${fr('ln 2', 'λ')}`),
    pq: 'C\'est la définition la plus demandée du chapitre. Elle permet de trouver la constante radioactive.',
    app: ['transformations-nucleaires', 'module_3c_cours', 'Cours : demi-vie'], av: ['loi'] },
  { id: 'protection', ref: '16.11', palier: 0, min: 20, nom: 'Citer les moyens de protection contre les rayonnements',
    cours: 'page 6, III.3', ex: ['ecrans', 'irradiation'],
    q: 'Cite les trois règles pour limiter l\'exposition aux rayonnements. Quelle est la différence entre irradiation et contamination ?',
    r: 'S\'éloigner de la source, utiliser un écran, limiter la durée d\'exposition.<br>Irradiation : la source est à l\'extérieur du corps.<br>Contamination : la source est entrée dans le corps, par inhalation ou ingestion.',
    pq: 'C\'est une connaissance du cours, courte à apprendre, qui rapporte des points sans calcul.',
    app: ['transformations-nucleaires', 'module_4c_cours', 'Cours : se protéger'], av: [] },
  { id: 'medecine', ref: '16.10', palier: 0, min: 20, nom: 'Citer des applications médicales',
    cours: 'page 5, III.2', ex: ['scintigraphie', 'thyroide'],
    q: 'Cite deux applications médicales de la radioactivité. Pourquoi choisit-on des noyaux de demi-vie courte ?',
    r: 'La scintigraphie, pour faire une image d\'un organe.<br>La radiothérapie, pour détruire des cellules cancéreuses.<br>Avec une demi-vie courte, l\'activité diminue vite : le patient est exposé moins longtemps.',
    pq: 'C\'est une connaissance du cours, courte à apprendre, qui rapporte des points sans calcul.',
    app: ['transformations-nucleaires', 'module_4b_cours', 'Cours : applications médicales'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'lire-demi-vie', palier: 1, min: 15, nom: 'Lire une demi-vie sur une courbe et compter en demi-vies',
    cours: 'page 4, II.3.c', ex: ['demi-graphique:questions 2, 3 et 4'],
    q: 'Un noyau a une demi-vie de 6,0 h. L\'activité initiale est de 800 MBq. Sans exponentielle, calcule l\'activité au bout de 24 h. Comment lit-on une demi-vie sur une courbe ?',
    r: l('24 h = 4 demi-vies', `A = ${fr('800', '2<sup>4</sup>')}`, `A = ${fr('800', '16')} = 50 MBq`) + 'Sur la courbe, on cherche la date où il reste la moitié de la valeur initiale.',
    pq: 'C\'est un geste court, sans calculatrice, qui permet aussi de vérifier un résultat.',
    app: ['transformations-nucleaires', 'module_3d_cours', 'Cours : lire une demi-vie'], av: ['demi-vie'] },
  { id: 'lois-conservation', palier: 1, min: 20, nom: 'Compléter une équation avec les lois de conservation',
    cours: 'page 2, I.4.d, et page 3, I.4.e', ex: ['completer'],
    q: `Énonce les deux lois de conservation. Complète : ${n(nuc(210, 84, 'Po') + ' → ' + nuc('A', 'Z', 'Pb') + ' + ' + nuc(4, 2, 'He'))}.`,
    r: 'Le nombre de nucléons se conserve. La charge électrique se conserve.' + l('210 = A + 4 donc A = 206', '84 = Z + 2 donc Z = 82') + l(`${nuc(210, 84, 'Po')} → ${nuc(206, 82, 'Pb')} + ${nuc(4, 2, 'He')}`),
    pq: 'Ce sont deux additions à vérifier. Toutes les équations du chapitre se trouvent de cette façon.',
    app: ['transformations-nucleaires', 'module_2b_cours', 'Cours : équilibrer une réaction nucléaire'], av: ['noyau', 'types'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'equation-nucleaire', ref: '16.4', palier: 2, min: 25, nom: 'Écrire une équation de désintégration avec les lois de conservation',
    cours: 'page 2, I.4.d, et page 3, I.4.f', ex: ['ecrire', 'successives'],
    q: `L'iode 131 (Z égal à 53) est émetteur ${bm}. Écris l'équation de sa désintégration. Données : ${n('Te : Z = 52')} ; ${n('Xe : Z = 54')}.`,
    r: l(`${nuc(131, 53, 'I')} → ${nuc(131, 54, 'Xe')} + ${nuc(0, '−1', 'e')}`) + l('Nucléons : 131 = 131 + 0', 'Charge : 53 = 54 − 1'),
    pq: 'Les sujets le demandent sans rien donner à compléter : il faut connaître la particule et trouver le noyau fils.',
    app: ['transformations-nucleaires', 'module_2_questions', 'Questions : équations nucléaires'], av: ['lois-conservation'] },
  { id: 'equation-diff', ref: '16.6', palier: 2, min: 30, nom: 'Établir et résoudre l\'équation différentielle de la décroissance',
    cours: 'page 4, II.2', ex: ['demonstration'],
    q: 'À partir des deux expressions de l\'activité, établis l\'équation différentielle vérifiée par le nombre de noyaux. Vérifie ensuite que la loi de décroissance en est la solution.',
    r: l(`A = −${dN} et A = λ × N`, `−${dN} = λ × N`, `${dN} + λ × N = 0`) + l(`N(t) = ${N0} × ${elt}`, `${dN} = −λ × ${N0} × ${elt}`, `${dN} = −λ × N`) + `L'équation est vérifiée, et ${n('N(0) = ' + N0)}.`,
    pq: 'C\'est la même méthode que pour le circuit RC. Il faut d\'abord connaître l\'activité et la loi de décroissance.',
    app: ['transformations-nucleaires', 'module_3b_cours', 'Cours : équation différentielle et solution'], av: ['activite', 'loi'] },
  { id: 'date', palier: 2, min: 20, nom: 'Calculer une date avec la loi de décroissance',
    cours: 'page 5, III.1, calcul de la durée', ex: ['demi-relation:question 3', 'thyroide:question 3'],
    q: 'Une source a une demi-vie de 8,0 jours. Au bout de combien de temps son activité est-elle divisée par 10 ?',
    r: l(`${fr('A', A0)} = ${elt} = 0,10`, '−λ × t = ln(0,10)', `t = −${fr(demi, 'ln 2')} × ln(0,10)`, `t = −${fr('8,0', 'ln 2')} × ln(0,10)`, 't = 27 jours'),
    pq: 'Il faut isoler la durée avec un logarithme : on le travaille quand la loi et la demi-vie sont acquises.',
    app: ['transformations-nucleaires', 'module_3_questions', 'Questions : décroissance radioactive'], av: ['activite', 'demi-vie'] },
  { id: 'sujet-radon', palier: 2, min: 55, nom: 'Traiter un sujet type bac : le radon dans les maisons',
    cours: 'parties I et II, et page 6, III.3', ex: ['radon'],
    q: 'Refais les questions 4, 7, 8 et 9 de l\'{radon} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : les deux équations, l\'activité trouvée en comptant les demi-vies, la démonstration complète, puis le nombre de noyaux au départ.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['transformations-nucleaires', 'module_5', 'Exercices guidés'], av: ['protection', 'lire-demi-vie', 'equation-nucleaire', 'equation-diff', 'date'] },
  { id: 'sujet-tep', palier: 2, min: 55, nom: 'Traiter un sujet type bac : la tomographie par émission de positons',
    cours: 'parties I, II et III', ex: ['tep'],
    q: 'Refais les questions 3, 5, 8 et 14 de l\'{tep} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'équation de la désintégration, la masse injectée, l\'activité à 8 h 00 trouvée avec un nombre entier de demi-vies, puis la durée calculée avec un logarithme.',
    pq: 'Un sujet complet autour d\'un examen médical : on le garde pour quand les indispensables sont acquis.',
    app: null, av: ['medecine', 'protection', 'lire-demi-vie', 'equation-nucleaire', 'equation-diff', 'date'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'diagramme', ref: '16.2', palier: 3, min: 25, nom: 'Exploiter un diagramme (N, Z)',
    cours: 'pages 1 et 2, I.3', ex: ['lire-diagramme', 'noyau-fils'],
    q: `Où se trouvent les noyaux stables sur un diagramme (N, Z) ? Un noyau a trop de neutrons : quelle est sa radioactivité ? Comment varient N et Z ?`,
    r: `Les noyaux stables forment la vallée de la stabilité.<br>Un noyau qui a trop de neutrons est émetteur ${bm} : un neutron se transforme en proton.` + l('N diminue de 1', 'Z augmente de 1'),
    pq: 'Les sujets le demandent rarement, et le diagramme est alors fourni.',
    app: ['transformations-nucleaires', 'module_1b_cours', 'Cours : diagramme (N, Z) et stabilité'], av: ['noyau', 'types'] },
  { id: 'datation', ref: '16.9', palier: 3, min: 35, nom: 'Dater un événement',
    cours: 'page 5, III.1', ex: ['tombe', 'choisir-noyau'],
    q: 'Pourquoi le carbone 14 permet-il de dater un os ? Il reste 30 % de l\'activité d\'un os récent : calcule son âge. La demi-vie du carbone 14 est de 5730 ans.',
    r: 'Tant que l\'organisme vit, son carbone 14 est renouvelé. À sa mort, il n\'y a plus d\'échanges et le carbone 14 se désintègre.' + l(`t = ${fr(demi, 'ln 2')} × ln(${fr(A0, 'A')})`, `t = ${fr('5730', 'ln 2')} × ln(${fr('1', '0,30')})`, `t = 1,0 × ${p10('4')} ans`),
    pq: 'C\'est une application de la loi de décroissance, assez rare dans les sujets.',
    app: ['transformations-nucleaires', 'module_4a_cours', 'Cours : dater avec la radioactivité'], av: ['date'] },
  { id: 'sujet-otzi', palier: 3, min: 60, nom: 'Traiter un sujet long : Ötzi, l\'homme des glaces',
    cours: 'parties I et II, et page 5, III.1', ex: ['otzi'],
    q: 'Refais les questions 6, 9, 11 et 12 de l\'{otzi} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la vérification de la solution, le nombre de noyaux dans l\'échantillon, l\'expression de l\'âge, puis l\'intervalle dû à la précision de la mesure.',
    pq: 'Ce sujet est entièrement consacré à la datation, avec une ligne de Python : il suppose que le reste est solide.',
    app: null, av: ['equation-nucleaire', 'equation-diff', 'datation'] },
  { id: 'sujet-curiosity', palier: 3, min: 60, nom: 'Traiter un sujet long sur plusieurs chapitres : Curiosity, un robot nucléaire sur Mars',
    cours: 'parties I et II, plus satellites, forces et circuit RC', ex: ['curiosity'],
    q: 'Refais les questions 3, 4 et 6 de l\'{curiosity} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la constante radioactive et l\'activité, la puissance thermique trouvée avec l\'énergie d\'une désintégration, puis la puissance au bout de 14 ans.',
    pq: 'Ce sujet demande aussi trois autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['equation-nucleaire', 'demi-vie', 'activite'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'types', 'activite', 'loi', 'demi-vie',
  'lire-demi-vie', 'lois-conservation',
  'equation-nucleaire', 'equation-diff', 'date',
  'datation'
];

PARCOURS.lancer({
  titre: 'Transformations nucléaires', chapitre: 'Physique, Tle spé, chapitre 16', numero: 16,
  cle: 'transformations-nucleaires-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
