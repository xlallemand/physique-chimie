/* ============================================================
   Parcours de travail, Tle spé, chapitre 20 : mouvements d'un fluide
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
  ['force-table', 'Force de pression – Application directe'],
  ['force-hublot', 'Force de pression – Hublot d\'avion'],
  ['archimede-origine', 'Poussée d\'Archimède – Son origine'],
  ['couronne', 'Poussée d\'Archimède – La couronne du roi Hiéron'],
  ['iceberg', 'Flotter ou couler – L\'iceberg'],
  ['peniche', 'Flotter ou couler – Charger une péniche'],
  ['volume-duree', 'Débit volumique – Volume et durée'],
  ['section-vitesse', 'Débit volumique – Section et vitesse'],
  ['arrosage', 'Conservation du débit – Tuyau d\'arrosage'],
  ['sang', 'Conservation du débit – La circulation sanguine'],
  ['bernoulli-ecrire', 'Relation de Bernoulli – L\'écrire et la simplifier'],
  ['bernoulli-pression', 'Relation de Bernoulli – Calculer une pression'],
  ['torricelli', 'Vidange d\'un réservoir – Formule de Torricelli'],
  ['recuperateur', 'Vidange d\'un réservoir – Le récupérateur d\'eau'],
  ['venturi-tube', 'Effet Venturi – Tube horizontal'],
  ['venturi-vitres', 'Effet Venturi – Vitres et tempête'],
  ['plongee', 'Statique des fluides – Plongée'],
  ['surface-libre', 'Statique des fluides – Surface libre et vases reliés'],
  ['barometre', 'Mesurer une pression – Le baromètre à mercure'],
  ['creve-tonneau', 'Mesurer une pression – Le crève-tonneau de Pascal'],
  ['chateau', 'Le château d\'eau'],
  ['avion', 'Un avion de tourisme'],
  ['sous-marin', 'Un sous-marin d\'exploration'],
  ['lance', 'La lance à incendie']
];

/* Écritures répétées */
const DV = 'D<sub>V</sub>', PA = 'P<sub>A</sub>', PB = 'P<sub>B</sub>', vA = 'v<sub>A</sub>', vB = 'v<sub>B</sub>';
const pi = '<span style="white-space:nowrap">π⃗</span>', gv = 'g⃗';
const p10 = e => `10<sup>${e}</sup>`;                          // puissance de 10
const demi = fr('1', '2');
const rho = 'ρ<sub>eau</sub> = 1,00 × 10<sup>3</sup> kg·m<sup>−3</sup>', g = 'g = 9,81 N·kg<sup>−1</sup>';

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
  { id: 'force-pression', ref: '20.1', palier: 0, min: 20, nom: 'Connaître l\'expression de la force de pression en fonction de la pression et de la surface',
    cours: 'page 1, I.1', ex: ['force-table', 'force-hublot'],
    q: `Donne l'expression de la force de pression, avec les unités. Dans quelle direction s'exerce-t-elle ? Calcule la force exercée par l'air (${n('1,0 × ' + p10('5') + ' Pa')}) sur une vitre de ${n('0,50 m²')}.`,
    r: l('F = P × S') + 'F en newtons (N), P en pascals (Pa), S en mètres carrés (m²).<br>Elle est perpendiculaire à la surface et dirigée vers elle.' + l(`F = 1,0 × ${p10('5')} × 0,50`, `F = 5,0 × ${p10('4')} N`),
    pq: 'C\'est une formule du cours. Elle explique la poussée d\'Archimède et l\'effet du vent sur une aile.',
    app: ['mecanique-fluides', 'module_1a_cours', 'Cours : force de pression'], av: [] },
  { id: 'origine-archimede', ref: '20.2', palier: 0, min: 20, nom: 'Expliquer l\'origine de la poussée d\'Archimède',
    cours: 'page 1, I.2', ex: ['archimede-origine'],
    q: 'D\'où vient la poussée d\'Archimède ? Pourquoi est-elle dirigée vers le haut ?',
    r: 'C\'est la résultante des forces de pression exercées par le fluide sur le corps.<br>La pression augmente avec la profondeur : la force sur la face du dessous est plus grande que la force sur la face du dessus.<br>Les forces sur les côtés se compensent. La résultante est donc verticale, vers le haut.',
    pq: 'C\'est une explication à connaître par cœur : le programme la demande avec ces mots.',
    app: ['mecanique-fluides', 'module_1b_cours', 'Cours : poussée d\'Archimède'], av: ['force-pression'] },
  { id: 'archimede', ref: '20.3', palier: 0, min: 30, nom: 'Utiliser l\'expression de la poussée d\'Archimède',
    cours: 'pages 1 et 2, I.3 et I.4', ex: ['couronne', 'iceberg:questions 1 et 2', 'peniche:question 1'],
    q: `Donne l'expression vectorielle de la poussée d'Archimède. Calcule sa valeur pour une pierre de 2,0 L entièrement plongée dans l'eau. Données : ${n(rho)} ; ${n(g)}.`,
    r: l(`${pi} = −ρ<sub>fluide</sub> × V<sub>immergé</sub> × ${gv}`) + 'C\'est l\'opposé du poids du fluide déplacé.' + l(`V<sub>immergé</sub> = 2,0 L = 2,0 × ${p10('−3')} m³`, `π = 1,00 × ${p10('3')} × 2,0 × ${p10('−3')} × 9,81`, 'π = 20 N'),
    pq: 'C\'est l\'expression la plus demandée du chapitre. L\'erreur classique : prendre la masse volumique du corps au lieu de celle du fluide.',
    app: ['mecanique-fluides', 'module_1b_cours', 'Cours : poussée d\'Archimède'], av: ['origine-archimede'] },
  { id: 'debit', ref: '20.4', palier: 0, min: 25, nom: 'Connaître les deux expressions du débit volumique',
    cours: 'page 2, II', ex: ['volume-duree', 'section-vitesse'],
    q: `Donne l'expression du débit volumique en fonction du volume et de la durée, puis en fonction de la section et de la vitesse. De l'eau s'écoule à ${n('2,0 m·s<sup>−1</sup>')} dans un tuyau de section ${n('5,0 cm²')} : calcule le débit.`,
    r: l(`${DV} = ${fr('V', 'Δt')}`, `${DV} = S × v`) + `${DV} en m³·s<sup>−1</sup>, V en m³, Δt en s, S en m², v en m·s<sup>−1</sup>.` + l(`S = 5,0 cm² = 5,0 × ${p10('−4')} m²`, `${DV} = 5,0 × ${p10('−4')} × 2,0`, `${DV} = 1,0 × ${p10('−3')} m³·s<sup>−1</sup>`),
    pq: 'Ce sont deux formules du cours. Presque tous les sujets sur les fluides commencent par un débit.',
    app: ['mecanique-fluides', 'module_2a_cours', 'Cours : débit volumique'], av: [] },
  { id: 'hydrostatique', ref: '20.8', palier: 0, min: 40, nom: 'Utiliser la relation fondamentale de l\'hydrostatique',
    cours: 'pages 5 et 6, IV', ex: ['plongee', 'surface-libre', 'barometre', 'creve-tonneau'],
    q: `Donne la relation entre les pressions en deux points d'un liquide au repos en fonction de leurs altitudes. Calcule la pression à 20 m de profondeur dans l'eau. Données : ${n(rho)} ; ${n(g)} ; ${n('P<sub>0</sub> = 1,0 × ' + p10('5') + ' Pa')}.`,
    r: l('P<sub>2</sub> − P<sub>1</sub> = ρ × g × (z<sub>1</sub> − z<sub>2</sub>)') + 'Si on descend d\'une hauteur h, la pression augmente de ρ × g × h.' + l('P = P<sub>0</sub> + ρ × g × h', `P = 1,0 × ${p10('5')} + 1,00 × ${p10('3')} × 9,81 × 20`, `P = 3,0 × ${p10('5')} Pa`),
    pq: 'C\'est une formule de première, à garder en tête : elle sert pour la plongée, les barrages et les réservoirs.',
    app: ['mecanique-fluides', 'module_2d_cours', 'Cours : fluide au repos'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'convertir-section', palier: 1, min: 15, nom: 'Convertir un débit et calculer une section à partir d\'un diamètre',
    cours: 'page 2, II', ex: ['volume-duree:question 1', 'section-vitesse:question 1'],
    q: `Convertis ${n('30 L·min<sup>−1</sup>')} en ${n('m³·s<sup>−1</sup>')}. Calcule la section d'un tuyau de diamètre 2,0 cm.`,
    r: l(`${fr('30 × ' + p10('−3') + ' m³', '60 s')} = 5,0 × ${p10('−4')} m³·s<sup>−1</sup>`) + 'Le rayon est la moitié du diamètre, à écrire en mètres :' + l(`S = π × R²`, `S = π × (1,0 × ${p10('−2')})²`, `S = 3,1 × ${p10('−4')} m²`),
    pq: 'Une conversion ou un rayon oublié rend faux tous les calculs de vitesse : c\'est l\'erreur la plus fréquente du chapitre.',
    app: ['mecanique-fluides', 'module_2_questions', 'Questions : écoulement d\'un fluide'], av: ['debit'] },
  { id: 'flotter', palier: 1, min: 25, nom: 'Prévoir si un corps flotte et calculer le volume immergé',
    cours: 'page 2, I.4', ex: ['iceberg:questions 3 et 4', 'peniche:questions 2, 3 et 4'],
    q: `Un bloc de bois de masse volumique ${n('600 kg·m<sup>−3</sup>')} et de volume ${n('0,10 m³')} est posé sur l'eau. Flotte-t-il ? Quel est son volume immergé ?`,
    r: 'Sa masse volumique est plus petite que celle de l\'eau : il flotte.<br>À l\'équilibre, la poussée d\'Archimède compense le poids :' + l('ρ<sub>eau</sub> × V<sub>immergé</sub> × g = ρ<sub>bois</sub> × V × g', `V<sub>immergé</sub> = ${fr('600', '1000')} × 0,10`, 'V<sub>immergé</sub> = 0,060 m³'),
    pq: 'C\'est l\'utilisation la plus courante de la poussée d\'Archimède : poids et poussée se compensent.',
    app: ['mecanique-fluides', 'module_1c_cours', 'Cours : flotter ou couler'], av: ['archimede'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'conservation', ref: '20.5', palier: 2, min: 30, nom: 'Exploiter la conservation du débit volumique',
    cours: 'pages 2 et 3, II.2', ex: ['arrosage', 'sang'],
    q: `Dans quelles conditions le débit volumique se conserve-t-il ? L'eau circule à ${n('1,0 m·s<sup>−1</sup>')} dans un tuyau de ${n('6,0 cm²')} qui se rétrécit à ${n('2,0 cm²')}. Calcule la vitesse dans le rétrécissement.`,
    r: 'Il faut un fluide incompressible, en régime permanent.' + l(`S<sub>A</sub> × ${vA} = S<sub>B</sub> × ${vB}`, `${vB} = ${fr('6,0', '2,0')} × 1,0`, `${vB} = 3,0 m·s<sup>−1</sup>`) + 'Quand la section diminue, la vitesse augmente.',
    pq: 'Les sujets s\'en servent juste avant la relation de Bernoulli, une fois les expressions du débit acquises.',
    app: ['mecanique-fluides', 'module_2a_cours', 'Cours : débit volumique'], av: ['debit', 'convertir-section'] },
  { id: 'bernoulli', ref: '20.6', palier: 2, min: 45, nom: 'Exploiter la relation de Bernoulli (elle est fournie)',
    cours: 'pages 3 et 4, III', ex: ['bernoulli-ecrire', 'bernoulli-pression', 'torricelli', 'recuperateur'],
    q: `La relation de Bernoulli est donnée : ${n(`${demi} × ρ × v² + ρ × g × z + P = constante`)}. Un grand réservoir ouvert a un petit trou, 5,0 m sous la surface. Quelles simplifications peux-tu faire ? Trouve la vitesse de sortie.`,
    r: 'A est à la surface, B à la sortie du trou.<br>Les deux points sont à l\'air libre : les pressions sont égales.<br>Le réservoir est grand et le trou petit : la vitesse en A est négligeable.' + l(`ρ × g × z<sub>A</sub> = ${demi} × ρ × ${vB}² + ρ × g × z<sub>B</sub>`, `${vB} = √(2 × g × (z<sub>A</sub> − z<sub>B</sub>))`, `${vB} = √(2 × 9,81 × 5,0)`, `${vB} = 9,9 m·s<sup>−1</sup>`),
    pq: 'La relation est donnée le jour du bac. Ce qui compte, c\'est de choisir les deux points et de justifier les simplifications.',
    app: ['mecanique-fluides', 'module_2b_cours', 'Cours : relation de Bernoulli'], av: ['conservation'] },
  { id: 'sujet-chateau', palier: 2, min: 55, nom: 'Traiter un sujet type bac : le château d\'eau',
    cours: 'parties II, III et IV', ex: ['chateau'],
    q: 'Refais les questions 3, 5, 6 et 8 de l\'{chateau} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la hauteur maximale d\'un robinet, les simplifications justifiées, la vitesse théorique, puis le débit réel et la durée de remplissage. La question 11 parle d\'un effet étudié au palier suivant, mais la relation de Bernoulli suffit.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['mecanique-fluides', 'module_4', 'Exercices guidés'], av: ['force-pression', 'hydrostatique', 'conservation', 'bernoulli'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'venturi', ref: '20.7', palier: 3, min: 40, nom: 'Expliquer l\'effet Venturi et ses applications',
    cours: 'pages 4 et 5, III.6', ex: ['venturi-tube', 'venturi-vitres'],
    q: 'Énonce l\'effet Venturi et démontre-le. Cite deux applications.',
    r: 'Dans une conduite horizontale, si la section diminue, la vitesse du fluide augmente et sa pression diminue.<br>1. Le débit se conserve : si la section est plus petite en B, la vitesse y est plus grande.<br>2. Relation de Bernoulli, avec des altitudes égales :' + l(`${PA} − ${PB} = ${demi} × ρ × (${vB}² − ${vA}²)`) + `${vB} est supérieure à ${vA}, donc ${PB} est inférieure à ${PA}.<br>Applications : trompe à eau, pulvérisateur de parfum, portance d'une aile.`,
    pq: 'Les sujets le demandent rarement. C\'est une conséquence des deux relations précédentes : on y vient après elles.',
    app: ['mecanique-fluides', 'module_3a_cours', 'Cours : effet Venturi'], av: ['conservation', 'bernoulli'] },
  { id: 'sujet-avion', palier: 3, min: 55, nom: 'Traiter un sujet long : un avion de tourisme',
    cours: 'parties I, II, III et IV', ex: ['avion'],
    q: 'Refais les questions 2, 4, 6 et 11 de l\'{avion} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'explication de la pression plus faible, la portance comparée au poids, la vitesse donnée par le tube de Pitot, puis la hauteur à laquelle l\'essence peut monter.',
    pq: 'La portance et le carburateur reposent sur l\'effet Venturi : ce sujet suppose que tout le reste est solide.',
    app: ['mecanique-fluides', 'module_3b_cours', 'Cours : applications de l\'effet Venturi'], av: ['force-pression', 'hydrostatique', 'venturi'] },
  { id: 'sujet-sous-marin', palier: 3, min: 60, nom: 'Traiter un sujet long : un sous-marin d\'exploration',
    cours: 'tout le chapitre, plus deuxième loi de Newton', ex: ['sous-marin'],
    q: 'Refais les questions 3, 6, 9 et 13 de l\'{sous-marin} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : la masse d\'eau à embarquer, la vitesse d\'entrée de l\'eau, la force sur le hublot, puis l\'accélération au début de la remontée.',
    pq: 'Quatorze questions, avec toutes les relations du chapitre et la deuxième loi de Newton : à faire en dernier.',
    app: null, av: ['flotter', 'hydrostatique', 'bernoulli'] },
  { id: 'sujet-lance', palier: 3, min: 60, nom: 'Traiter un sujet long sur plusieurs chapitres : la lance à incendie',
    cours: 'parties II et III, plus mouvement dans un champ, énergie et son', ex: ['lance'],
    q: 'Refais les questions 2, 3, 5 et 8 de l\'{lance} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : les deux vitesses de l\'eau, la pression dans le tuyau, l\'équation de la trajectoire, puis la puissance de la pompe.',
    pq: 'Ce sujet demande aussi trois autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['bernoulli'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'force-pression', 'archimede', 'debit', 'hydrostatique',
  'convertir-section', 'flotter',
  'conservation', 'bernoulli',
  'venturi'
];

PARCOURS.lancer({
  titre: 'Mouvements d\'un fluide', chapitre: 'Physique, Tle spé, chapitre 20', numero: 20,
  cle: 'mecanique-fluides-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
