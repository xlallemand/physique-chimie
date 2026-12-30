/* ============================================================
   Parcours de travail, Tle spé, chapitre 18 : équilibre chimique et piles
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
  ['taux', 'Équilibre dynamique – Taux d\'avancement final'],
  ['equilibre-ab', 'Équilibre dynamique – Interprétation microscopique'],
  ['ecrire-quotient', 'Quotient de réaction – Écrire l\'expression'],
  ['melange', 'Quotient de réaction – Calculer après un mélange'],
  ['mesurer-k', 'Constante d\'équilibre – La mesurer'],
  ['inverses', 'Constante d\'équilibre – Réactions inverses et valeur de K'],
  ['cas-simple', 'Composition à l\'équilibre – Cas simple'],
  ['second-degre', 'Composition à l\'équilibre – Équation du second degré'],
  ['comparer', 'Sens d\'évolution – Comparer Qr et K'],
  ['argent', 'Sens d\'évolution – Extraire l\'argent'],
  ['usuels', 'Oxydants et réducteurs usuels – Les connaître'],
  ['bloc-s', 'Oxydants et réducteurs usuels – Métaux du bloc s'],
  ['separer', 'Constitution d\'une pile – Séparer les réactifs'],
  ['legender', 'Constitution d\'une pile – Légender un schéma'],
  ['nickel-argent', 'Fonctionnement – On connaît la réaction'],
  ['bornes', 'Fonctionnement – On connaît les bornes'],
  ['voltmetre', 'Sens de fonctionnement – Avec un voltmètre'],
  ['quotient-pile', 'Sens de fonctionnement – Avec le quotient de réaction'],
  ['charge-duree', 'Capacité d\'une pile – Charge et durée'],
  ['charge-electrons', 'Capacité d\'une pile – Charge et quantité d\'électrons'],
  ['capacite-nickel', 'Capacité à partir de la constitution – Pile nickel–argent'],
  ['capacite-diiode', 'Capacité à partir de la constitution – Pile diiode–zinc'],
  ['daniell', 'La pile Daniell'],
  ['rouge', 'Un équilibre qui voit rouge'],
  ['hydrogene', 'Rouler à l\'hydrogène'],
  ['citron', 'Une pile au citron']
];

/* Écritures répétées */
const Qr = 'Q<sub>r</sub>', em = 'e<sup>−</sup>', ne = 'n(e<sup>−</sup>)', M = 'mol·L<sup>−1</sup>';
const Cu2 = 'Cu<sup>2+</sup>', Zn2 = 'Zn<sup>2+</sup>', Ag1 = 'Ag<sup>+</sup>', Fe2 = 'Fe<sup>2+</sup>', Fe3 = 'Fe<sup>3+</sup>';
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
  { id: 'dynamique', ref: '18.1', palier: 0, min: 20, nom: 'Distinguer réaction totale et équilibre dynamique',
    cours: 'page 1, I.1', ex: ['taux', 'equilibre-ab'],
    q: 'Quelle est la différence entre une réaction totale et une réaction équilibrée à l\'état final ? Pourquoi dit-on que l\'équilibre est dynamique ?',
    r: 'Réaction totale : au moins un réactif a entièrement disparu.<br>Réaction équilibrée : tous les réactifs et tous les produits sont présents.<br>À l\'équilibre, les réactions dans les deux sens continuent, à la même vitesse : les concentrations ne changent plus.',
    pq: 'C\'est la définition de départ du chapitre. Elle donne son sens à la constante d\'équilibre.',
    app: ['equilibre-piles', 'module_1a_cours', 'Cours : équilibre dynamique'], av: [] },
  { id: 'quotient', ref: '18.2', palier: 0, min: 20, nom: 'Écrire et calculer un quotient de réaction',
    cours: 'page 1, I.2', ex: ['ecrire-quotient'],
    q: `Écris l'expression du quotient de réaction pour ${n('2 ' + Fe3 + '(aq) + Cu(s) ⇄ 2 ' + Fe2 + '(aq) + ' + Cu2 + '(aq)')}. Quelles espèces n'y apparaissent pas ?`,
    r: l(`${Qr} = ${fr(`[${Fe2}]<sup>2</sup> × [${Cu2}]`, `[${Fe3}]<sup>2</sup>`)}`) + 'Les produits sont en haut, les réactifs en bas, chacun avec son nombre stœchiométrique en exposant.<br>Les solides et l\'eau n\'apparaissent pas.',
    pq: 'C\'est une formule du cours. Sans elle, on ne peut ni calculer une constante d\'équilibre, ni prévoir un sens d\'évolution.',
    app: ['equilibre-piles', 'module_1b_cours', 'Cours : quotient de réaction'], av: [] },
  { id: 'constante', ref: '18.3', palier: 0, min: 25, nom: 'Définir et calculer une constante d\'équilibre',
    cours: 'page 2, I.3', ex: ['mesurer-k', 'inverses'],
    q: 'Qu\'est-ce que la constante d\'équilibre ? De quoi dépend-elle ? Une réaction a pour constante 200 : quelle est la constante de la réaction inverse ?',
    r: `C'est la valeur du quotient de réaction quand l'équilibre est atteint.<br>Elle ne dépend que de la température, pas des quantités de départ.` + l(`K′ = ${fr('1', 'K')}`, `K′ = ${fr('1', '200')}`, `K′ = 5,0 × ${p10('−3')}`),
    pq: 'C\'est une définition du cours. Elle permet aussi de dire si une réaction est presque totale.',
    app: ['equilibre-piles', 'module_1c_cours', 'Cours : constante d\'équilibre'], av: ['dynamique', 'quotient'] },
  { id: 'constitution', ref: '18.7', palier: 0, min: 25, nom: 'Décrire une pile : demi-piles, pont salin, anode, cathode',
    cours: 'page 4, III.1, et page 5, III.2', ex: ['separer:questions 2, 3 et 4', 'legender'],
    q: 'De quoi est constituée une pile ? Pourquoi sépare-t-on les réactifs ? À quoi sert le pont salin ? Définis l\'anode et la cathode.',
    r: 'Deux demi-piles, une par couple, reliées par un pont salin (ou une membrane), avec une électrode dans chacune.<br>On sépare les réactifs pour obliger les électrons à passer par le circuit extérieur.<br>Le pont salin ferme le circuit et garde les solutions neutres, grâce au déplacement de ses ions.<br>Anode : électrode où a lieu l\'oxydation. Cathode : électrode où a lieu la réduction.',
    pq: 'Ce sont des définitions du cours. Elles servent aussi dans le chapitre sur l\'électrolyse.',
    app: ['equilibre-piles', 'module_3b_cours', 'Cours : constitution d\'une pile'], av: [] },
  { id: 'capacite', ref: '18.9', palier: 0, min: 25, nom: 'Relier capacité, intensité, durée et quantité d\'électrons',
    cours: 'page 8, III.4', ex: ['charge-duree', 'charge-electrons'],
    q: `Donne les deux expressions de la capacité d'une pile : en fonction de l'intensité et de la durée, puis en fonction de la quantité d'électrons. Calcule la quantité d'électrons échangée par une pile qui débite 100 mA pendant 10 h. Donnée : ${n('F = 9,65 × ' + p10('4') + ' C·mol<sup>−1</sup>')}.`,
    r: l('Q = I × Δt', `Q = ${ne} × F`) + l('Q = 0,100 × 10 × 3600', `Q = 3,6 × ${p10('3')} C`, `${ne} = ${fr('Q', 'F')}`, `${ne} = 3,7 × ${p10('−2')} mol`),
    pq: 'Ce sont deux formules du cours, utilisées aussi en électrolyse. L\'erreur classique : oublier de convertir les heures en secondes.',
    app: ['equilibre-piles', 'module_3d_cours', 'Cours : capacité d\'une pile'], av: [] },
  { id: 'redox-usuels', ref: '18.6', palier: 0, min: 20, nom: 'Citer des oxydants et des réducteurs usuels',
    cours: 'page 3, II', ex: ['usuels', 'bloc-s'],
    q: 'Classe en oxydants et en réducteurs : dioxygène, dihydrogène, dichlore, ion hypochlorite de l\'eau de Javel, acide ascorbique, zinc. Pourquoi les métaux du bloc s sont-ils des réducteurs ?',
    r: 'Oxydants : dioxygène, dichlore, ion hypochlorite.<br>Réducteurs : dihydrogène, acide ascorbique, zinc.<br>Les métaux du bloc s ont 1 ou 2 électrons sur leur couche externe : ils les perdent facilement pour former un ion stable.',
    pq: 'C\'est une liste du cours, courte à apprendre, qui rapporte des points sans calcul.',
    app: ['equilibre-piles', 'module_2_cours', 'Cours : oxydants et réducteurs usuels'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'calculer-melange', palier: 1, min: 20, nom: 'Calculer un quotient de réaction après un mélange',
    cours: 'page 1, I.2.b, et page 3, exemple 2', ex: ['melange'],
    q: `On mélange 20 mL d'une solution d'ions ${Ag1} à ${n('0,10 ' + M)} et 30 mL d'une autre solution. Quelle est la concentration des ions ${Ag1} juste après le mélange ?`,
    r: l(`n = 0,10 × 20 × ${p10('−3')} = 2,0 × ${p10('−3')} mol`, 'V = 20 + 30 = 50 mL', `[${Ag1}] = ${fr('2,0 × ' + p10('−3'), '50 × ' + p10('−3'))}`, `[${Ag1}] = 4,0 × ${p10('−2')} ${M}`) + 'C\'est cette concentration, et non celle du flacon, qu\'il faut mettre dans le quotient de réaction.',
    pq: 'L\'oubli de la dilution est l\'erreur la plus fréquente : elle rend faux tout ce qui suit.',
    app: ['equilibre-piles', 'module_1_simulation', 'Simulateur : quotient de réaction et constante d\'équilibre'], av: ['quotient'] },
  { id: 'demi-equations', palier: 1, min: 20, nom: 'Écrire les demi-équations et l\'équation d\'une réaction d\'oxydoréduction',
    cours: 'page 4, III.1', ex: ['separer:question 1'],
    q: `Les ions ${Ag1} réagissent avec le cuivre métallique. Couples : ${n(Ag1 + ' / Ag')} et ${n(Cu2 + ' / Cu')}. Écris les demi-équations dans le sens où elles se font, puis l'équation de la réaction.`,
    r: l(`${Ag1} + ${em} → Ag (réduction)`, `Cu → ${Cu2} + 2 ${em} (oxydation)`) + 'On multiplie la première par 2 pour avoir autant d\'électrons des deux côtés :' + l(`2 ${Ag1} + Cu → 2 Ag + ${Cu2}`),
    pq: 'C\'est un geste de première : sans lui, on ne peut pas étudier une pile.',
    app: ['equilibre-piles', 'module_3a_cours', 'Cours : expérience initiale'], av: [] },

  /* ---------- Réussir au bac ---------- */
  { id: 'sens-evolution', ref: '18.4', palier: 2, min: 25, nom: 'Prévoir le sens d\'évolution en comparant quotient de réaction et constante d\'équilibre',
    cours: 'page 2, I.4', ex: ['comparer', 'argent'],
    q: 'Énonce le critère d\'évolution spontanée. Une réaction a pour constante d\'équilibre 3,2 et le quotient de réaction initial vaut 10. Dans quel sens le système évolue-t-il ?',
    r: `Le système évolue dans le sens qui rapproche ${Qr} de K.` + l(`${Qr} < K : sens direct`, `${Qr} > K : sens indirect`, `${Qr} = K : pas d'évolution`) + '10 est supérieur à 3,2 : le système évolue dans le sens indirect.',
    pq: 'Les sujets le demandent, une fois le quotient de réaction et la constante d\'équilibre acquis.',
    app: ['equilibre-piles', 'module_1d_cours', 'Cours : critère d\'évolution spontanée'], av: ['constante', 'calculer-melange'] },
  { id: 'fonctionnement', ref: '18.8', palier: 2, min: 45, nom: 'Écrire les réactions aux électrodes et trouver les bornes d\'une pile',
    cours: 'pages 5 à 7, III.3', ex: ['nickel-argent', 'bornes', 'voltmetre', 'quotient-pile'],
    q: `Dans une pile zinc-cuivre, le zinc est la borne négative. Écris la réaction à chaque électrode. Donne le sens des électrons, celui du courant et celui des cations du pont salin.`,
    r: 'Les électrons sortent de la borne négative : le zinc est oxydé, c\'est l\'anode.' + l(`Anode : Zn → ${Zn2} + 2 ${em}`, `Cathode : ${Cu2} + 2 ${em} → Cu`) + 'Dans le circuit extérieur, les électrons vont du zinc vers le cuivre et le courant du cuivre vers le zinc.<br>Les cations du pont salin vont vers la demi-pile du cuivre, où des charges positives disparaissent.',
    pq: 'C\'est le cœur des sujets sur les piles. Il faut d\'abord savoir écrire une demi-équation et connaître la constitution d\'une pile.',
    app: ['equilibre-piles', 'module_3c_cours', 'Cours : fonctionnement d\'une pile'], av: ['constitution', 'demi-equations'] },
  { id: 'capacite-constitution', ref: '18.10', palier: 2, min: 40, nom: 'Déterminer la capacité d\'une pile à partir de sa constitution',
    cours: 'pages 8 et 9, III.4', ex: ['capacite-nickel', 'capacite-diiode'],
    q: `Une pile contient 0,050 mol de zinc et 0,020 mol d'ions ${Cu2}. Sa réaction ${n('Zn + ' + Cu2 + ' → ' + Zn2 + ' + Cu')} est totale. Calcule sa capacité, puis sa durée de fonctionnement pour un courant de 100 mA. Donnée : ${n('F = 9,65 × ' + p10('4') + ' C·mol<sup>−1</sup>')}.`,
    r: `Les ions ${Cu2} sont le réactif limitant.` + l('x<sub>max</sub> = 0,020 mol', `${ne} = 2 × x<sub>max</sub> = 0,040 mol`, `Q = ${ne} × F`, `Q = 3,9 × ${p10('3')} C`) + l(`Δt = ${fr('Q', 'I')}`, `Δt = 3,9 × ${p10('4')} s, soit environ 11 h`),
    pq: 'Le calcul enchaîne réactif limitant, électrons échangés, charge et durée : chaque étape doit être acquise.',
    app: ['equilibre-piles', 'module_3_questions', 'Questions : piles'], av: ['capacite', 'demi-equations'] },
  { id: 'sujet-daniell', palier: 2, min: 55, nom: 'Traiter un sujet type bac : la pile Daniell',
    cours: 'parties I et III', ex: ['daniell'],
    q: 'Refais les questions 3, 5, 9 et 14 de l\'{daniell} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le sens d\'évolution justifié, le schéma complet avec tous les sens de déplacement, la capacité, puis l\'effet du réactif limitant.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['equilibre-piles', 'module_4', 'Exercices guidés'], av: ['sens-evolution', 'fonctionnement', 'capacite-constitution'] },
  { id: 'sujet-rouge', palier: 2, min: 55, nom: 'Traiter un sujet type bac : un équilibre qui voit rouge',
    cours: 'partie I', ex: ['rouge'],
    q: 'Refais les questions 4, 5, 8 et 9 de l\'{rouge} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : les concentrations à l\'équilibre, la constante, les nouvelles concentrations après l\'ajout, puis le sens d\'évolution.',
    pq: 'Un sujet complet sur l\'équilibre, avec une mesure d\'absorbance : on le garde pour quand les indispensables sont acquis.',
    app: null, av: ['constante', 'sens-evolution'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'composition', ref: '18.5', palier: 3, min: 40, nom: 'Calculer la composition à l\'équilibre à partir de la constante',
    cours: 'page 2, I.3', ex: ['cas-simple', 'second-degre'],
    q: `Pour l'équilibre ${n('A ⇄ B')}, la constante vaut 4,0. Au départ, il n'y a que A, à ${n('0,10 ' + M)}. Calcule les concentrations à l'équilibre.`,
    r: 'On note y la concentration de B formée.' + l('[A] = 0,10 − y', '[B] = y', `K = ${fr('y', '0,10 − y')} = 4,0`, 'y = 0,40 − 4,0 × y', `y = ${fr('0,40', '5,0')} = 0,080`) + l(`[B] = 0,080 ${M}`, `[A] = 0,020 ${M}`),
    pq: 'C\'est plus rare dans les sujets, et le calcul peut conduire à une équation du second degré.',
    app: ['equilibre-piles', 'module_1_questions', 'Questions : équilibre chimique'], av: ['constante'] },
  { id: 'sujet-hydrogene', palier: 3, min: 60, nom: 'Traiter un sujet long : rouler à l\'hydrogène',
    cours: 'parties II et III, plus gaz parfait et énergie électrique', ex: ['hydrogene'],
    q: 'Refais les questions 2, 8, 9 et 12 de l\'{hydrogene} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : les réactions aux électrodes, la capacité du réservoir plein, l\'énergie en kilowattheures, puis la pression trouvée avec le modèle du gaz parfait.',
    pq: 'La pile à combustible est une situation nouvelle, avec de très grands nombres : ce sujet suppose que tout le reste est solide.',
    app: null, av: ['redox-usuels', 'fonctionnement', 'capacite'] },
  { id: 'sujet-citron', palier: 3, min: 60, nom: 'Traiter un sujet long sur plusieurs chapitres : une pile au citron',
    cours: 'partie III, plus pH, titrage et cinétique', ex: ['citron'],
    q: 'Refais les questions 2, 5, 8 et 11 de l\'{citron} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la concentration du jus avec la dilution, les réactions aux électrodes, la masse de zinc et le volume de gaz, puis le temps de demi-réaction.',
    pq: 'Ce sujet demande aussi trois autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['fonctionnement', 'capacite-constitution'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'quotient', 'constante', 'constitution', 'capacite',
  'calculer-melange', 'demi-equations',
  'sens-evolution', 'fonctionnement', 'capacite-constitution',
  'composition'
];

PARCOURS.lancer({
  titre: 'Équilibre chimique et piles', chapitre: 'Chimie, Tle spé, chapitre 18', numero: 18,
  cle: 'equilibre-piles-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
