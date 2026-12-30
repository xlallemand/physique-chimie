/* ============================================================
   Parcours de travail, Tle spé, chapitre 17 : thermodynamique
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
  ['boites', 'Du microscopique au macroscopique – Trois boîtes de gaz'],
  ['unites', 'Du microscopique au macroscopique – Unités'],
  ['volley', 'Équation d\'état du gaz parfait – Ballon de volley'],
  ['helium', 'Équation d\'état du gaz parfait – Bouteille d\'hélium'],
  ['volume-molaire', 'Volume molaire d\'un gaz – Loi d\'Avogadro-Ampère'],
  ['air-chaud', 'Masse volumique d\'un gaz – Air chaud et air froid'],
  ['chauffer-eau', 'Énergie interne – Chauffer de l\'eau'],
  ['temperature-finale', 'Énergie interne – Température finale'],
  ['sens-modes', 'Transferts thermiques – Sens et modes'],
  ['isotherme', 'Transferts thermiques – La bouteille isotherme'],
  ['bouilloire', 'Bilan d\'énergie – La bouilloire'],
  ['laiton', 'Bilan d\'énergie – Mesurer une capacité thermique'],
  ['micro-ondes', 'Flux thermique – Four à micro-ondes'],
  ['congelateur', 'Flux thermique – Au congélateur'],
  ['relation-flux', 'Résistance thermique – Relation avec le flux'],
  ['mur-isole', 'Résistance thermique – Mur isolé'],
  ['terre-calcul', 'Température terrestre – Calcul à connaître'],
  ['albedo', 'Température terrestre – Albédo et effet de serre'],
  ['etablir-newton', 'Loi de Newton – Établir l\'équation différentielle'],
  ['resoudre-newton', 'Loi de Newton – Résoudre l\'équation différentielle'],
  ['cafe', 'Exploiter la loi de Newton – Le café'],
  ['canette', 'Exploiter la loi de Newton – Une canette'],
  ['montgolfiere', 'Un vol en montgolfière'],
  ['maison', 'Rénover une maison'],
  ['rechauffement', 'La Terre se réchauffe'],
  ['ballon-sonde', 'Un ballon-sonde dans la stratosphère']
];

/* Écritures répétées */
const Rth = 'R<sub>th</sub>', Tth = 'T<sub>th</sub>', T0 = 'T<sub>0</sub>', dT = fr('dT', 'dt'), et = 'e<sup>−t/τ</sup>', DU = 'ΔU';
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
  { id: 'gaz-parfait', ref: '17.1', palier: 0, min: 25, nom: 'Connaître et utiliser l\'équation d\'état du gaz parfait',
    cours: 'page 2, I.3', ex: ['volley', 'helium:questions 1, 2 et 3'],
    q: `Écris l'équation d'état du gaz parfait, avec les unités. Calcule la quantité de matière d'air contenue dans 5,0 L, à 20 °C sous ${n('1,0 × ' + p10('5') + ' Pa')}. Donnée : ${n('R = 8,31 J·K<sup>−1</sup>·mol<sup>−1</sup>')}.`,
    r: l('P × V = n × R × T') + 'P en pascals, V en mètres cubes, n en moles, T en kelvins.' + l('T = 20 + 273 = 293 K', `V = 5,0 × ${p10('−3')} m<sup>3</sup>`, `n = ${fr('P × V', 'R × T')}`, 'n = 0,21 mol'),
    pq: 'C\'est la formule de départ du chapitre. Les erreurs viennent presque toujours des unités.',
    app: ['thermodynamique', 'module_1b_cours', 'Cours : équation d\'état du gaz parfait'], av: [] },
  { id: 'microscopique', ref: '17.2', palier: 0, min: 20, nom: 'Relier pression, température et masse volumique au comportement microscopique, citer les limites du gaz parfait',
    cours: 'page 1, I.1 et I.2, et page 2, I.4', ex: ['boites', 'helium:question 4'],
    q: 'À quoi correspondent, à l\'échelle microscopique, la température et la pression d\'un gaz ? Quelles sont les deux hypothèses du modèle du gaz parfait ? Quand n\'est-il plus valable ?',
    r: 'Température : l\'agitation des particules.<br>Pression : les chocs des particules sur les parois.<br>Hypothèses : les particules sont ponctuelles et n\'ont pas d\'interaction entre elles, sauf les chocs.<br>Le modèle n\'est plus valable si la pression ou la masse volumique est trop élevée.',
    pq: 'C\'est une définition du cours. Elle rapporte des points sans calcul.',
    app: ['thermodynamique', 'module_1a_cours', 'Cours : deux échelles pour décrire un gaz'], av: [] },
  { id: 'energie-interne', ref: '17.4', palier: 0, min: 20, nom: 'Connaître l\'expression de la variation d\'énergie interne en fonction de la variation de température',
    cours: 'page 3, II.1, et page 4', ex: ['chauffer-eau'],
    q: `Donne l'expression de la variation d'énergie interne d'un système incompressible en fonction de sa masse et de sa variation de température. Calcule-la pour 0,50 kg d'eau chauffée de 20 °C à 80 °C. Donnée : ${n('c = 4180 J·kg<sup>−1</sup>·K<sup>−1</sup>')}.`,
    r: l(`${DU} = m × c × (T<sub>f</sub> − T<sub>i</sub>)`, `${DU} = 0,50 × 4180 × (80 − 20)`, `${DU} = 1,3 × ${p10('5')} J`) + 'Une variation de température a la même valeur en °C et en kelvins.',
    pq: 'C\'est une formule du cours. Tous les bilans d\'énergie du chapitre s\'appuient dessus.',
    app: ['thermodynamique', 'module_2a_cours', 'Cours : énergie interne'], av: [] },
  { id: 'transferts', ref: '17.5', palier: 0, min: 20, nom: 'Prévoir le sens d\'un transfert thermique et reconnaître les trois modes',
    cours: 'page 4, II.2 et II.3', ex: ['sens-modes', 'isotherme'],
    q: 'Dans quel sens se fait spontanément un transfert thermique ? Cite les trois modes et décris chacun en une phrase.',
    r: 'Du corps chaud vers le corps froid.<br>Conduction : par contact, sans transport de matière.<br>Convection : par le mouvement d\'un fluide.<br>Rayonnement : par une onde électromagnétique, même dans le vide.',
    pq: 'C\'est une définition du cours, qui revient très souvent en première question.',
    app: ['thermodynamique', 'module_2b_cours', 'Cours : transferts thermiques'], av: [] },
  { id: 'premier-principe', ref: '17.3', palier: 0, min: 25, nom: 'Énoncer le premier principe et faire un bilan d\'énergie',
    cours: 'page 5, II.4', ex: ['bouilloire'],
    q: 'Énonce le premier principe pour un système immobile. Une résistance fournit 100 kJ à de l\'eau, qui cède 15 kJ à l\'air. Calcule la variation d\'énergie interne de l\'eau.',
    r: 'La variation d\'énergie interne est égale à la somme des énergies échangées avec l\'extérieur.' + l(`${DU} = W + Q`) + 'L\'énergie reçue est comptée positivement, l\'énergie cédée négativement.' + l(`${DU} = 100 − 15`, `${DU} = 85 kJ`),
    pq: 'C\'est la loi centrale du chapitre. L\'équation de la loi de Newton commence par elle.',
    app: ['thermodynamique', 'module_2c_cours', 'Cours : premier principe de la thermodynamique'], av: ['energie-interne'] },
  { id: 'flux', ref: '17.6', palier: 0, min: 25, nom: 'Relier flux thermique, énergie et durée',
    cours: 'page 6, II.5', ex: ['micro-ondes', 'congelateur'],
    q: 'Donne l\'expression du flux thermique en fonction de l\'énergie transférée et de la durée, avec les unités. Quelle énergie un flux de 500 W transfère-t-il en 4 min 00 s ?',
    r: l(`Φ = ${fr('Q', 'Δt')}`) + 'Φ en watts, Q en joules, Δt en secondes.' + l('Q = Φ × Δt', 'Q = 500 × 240', `Q = 1,20 × ${p10('5')} J`),
    pq: 'C\'est une définition du cours : une puissance, donc une énergie divisée par une durée. Les sujets la demandent très souvent.',
    app: ['thermodynamique', 'module_2d_cours', 'Cours : flux thermique'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'convertir', palier: 1, min: 15, nom: 'Convertir une température, une pression et un volume',
    cours: 'page 1, tableau, et page 3, échelle Kelvin', ex: ['unites'],
    q: 'Convertis 25 °C en kelvins, 2,5 bar en pascals et 750 mL en mètres cubes. Une température augmente de 10 °C : de combien de kelvins augmente-t-elle ?',
    r: l('25 + 273 = 298 K', `2,5 × ${p10('5')} Pa`, `7,50 × ${p10('−4')} m<sup>3</sup>`) + 'Elle augmente de 10 K : les deux échelles sont seulement décalées.',
    pq: 'Une seule unité fausse et tout le calcul est faux : ce geste doit devenir automatique.',
    app: ['thermodynamique', 'module_1_questions', 'Questions : gaz parfait'], av: [] },
  { id: 'masse-volumique', palier: 1, min: 20, nom: 'Exprimer la masse volumique d\'un gaz parfait',
    cours: 'page 3, I.5.c (à savoir refaire)', ex: ['air-chaud'],
    q: 'À partir de l\'équation d\'état, exprime la masse volumique d\'un gaz parfait en fonction de la pression, de la température et de sa masse molaire. Pourquoi l\'air chaud monte-t-il ?',
    r: l(`ρ = ${fr('m', 'V')} et m = n × M`, `ρ = ${fr('n × M', 'V')}`, `${fr('n', 'V')} = ${fr('P', 'R × T')}`, `ρ = ${fr('P × M', 'R × T')}`) + 'Si la température augmente à la même pression, la masse volumique diminue : l\'air chaud est moins dense que l\'air froid.',
    pq: 'Ton cours le dit : cette expression est à savoir refaire. C\'est l\'équation d\'état et la définition de la masse volumique.',
    app: ['thermodynamique', 'module_1c_cours', 'Cours : volume molaire et masse volumique d\'un gaz'], av: ['gaz-parfait', 'convertir'] },
  { id: 'bilan', palier: 1, min: 30, nom: 'Trouver une température finale ou une capacité thermique avec un bilan d\'énergie',
    cours: 'page 5, II.4.c', ex: ['temperature-finale', 'laiton'],
    q: `Un bloc de 2,0 kg ${n('(c = 500 J·kg<sup>−1</sup>·K<sup>−1</sup>)')}, à 20 °C, reçoit 30 kJ. Calcule sa température finale.`,
    r: l(`${DU} = m × c × (T<sub>f</sub> − T<sub>i</sub>)`, `T<sub>f</sub> = T<sub>i</sub> + ${fr(DU, 'm × c')}`, `T<sub>f</sub> = 20 + ${fr('30 × ' + p10('3'), '2,0 × 500')}`, 'T<sub>f</sub> = 50 °C'),
    pq: 'C\'est le geste de base des bilans : écrire l\'énergie échangée, puis isoler la grandeur cherchée.',
    app: ['thermodynamique', 'module_2_simulation', 'Atelier : bilan d\'énergie'], av: ['energie-interne', 'premier-principe'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'resistance', ref: '17.7', palier: 2, min: 30, nom: 'Exploiter la résistance thermique',
    cours: 'page 7, III', ex: ['relation-flux', 'mur-isole'],
    q: `Un mur a une résistance thermique de ${n('0,050 K·W<sup>−1</sup>')}. Il fait 19 °C dedans et 4 °C dehors. Calcule le flux thermique et donne son sens. Que devient-il si on double l'épaisseur du mur ?`,
    r: l(`Φ = ${fr('T<sub>c</sub> − T<sub>f</sub>', Rth)}`, `Φ = ${fr('19 − 4', '0,050')}`, 'Φ = 300 W') + 'Il va de l\'intérieur, chaud, vers l\'extérieur, froid.<br>La résistance est proportionnelle à l\'épaisseur : elle double, donc le flux est divisé par 2.',
    pq: 'Les sujets sur l\'isolation le demandent. L\'expression de la résistance en fonction de l\'épaisseur est toujours fournie.',
    app: ['thermodynamique', 'module_3_cours', 'Cours : résistance thermique'], av: ['transferts', 'flux'] },
  { id: 'etablir-newton', ref: '17.9', palier: 2, min: 30, nom: 'Établir l\'équation différentielle de la loi de Newton',
    cours: 'page 11, V.2 et V.3', ex: ['etablir-newton'],
    q: `Un objet de masse m échange de la chaleur avec l'air, à la température constante ${Tth}. Établis l'équation différentielle vérifiée par sa température. Donnée : ${n('Φ = h × S × (' + Tth + ' − T)')}.`,
    r: 'Premier principe pendant une durée Δt très petite :' + l(`${DU} = Q`, `m × c × ΔT = h × S × (${Tth} − T) × Δt`, `${fr('ΔT', 'Δt')} = ${fr('h × S', 'm × c')} × (${Tth} − T)`) + `Quand Δt tend vers 0, avec ${n('τ = ' + fr('m × c', 'h × S'))} :` + l(`${dT} + ${fr('1', 'τ')} × T = ${fr(Tth, 'τ')}`),
    pq: 'C\'est la démonstration du chapitre. Elle enchaîne énergie interne, premier principe et flux : il faut les trois.',
    app: ['thermodynamique', 'module_5a_cours', 'Cours : loi de Newton et équation différentielle'], av: ['energie-interne', 'premier-principe', 'flux'] },
  { id: 'resoudre-newton', ref: '17.10', palier: 2, min: 25, nom: 'Résoudre cette équation ou vérifier une solution',
    cours: 'page 12, V.4', ex: ['resoudre-newton'],
    q: `Résous l'équation différentielle ${n(dT + ' + ' + fr('1', 'τ') + ' × T = ' + fr(Tth, 'τ'))}. La température initiale est ${T0}.`,
    r: l(`T = A × ${et} + ${Tth}`, `T(0) = A + ${Tth} = ${T0}`, `A = ${T0} − ${Tth}`, `T = (${T0} − ${Tth}) × ${et} + ${Tth}`) + `Au bout d'un temps très long, T tend vers ${Tth}.`,
    pq: 'C\'est la même méthode que pour la charge d\'un condensateur, une fois l\'équation établie.',
    app: ['thermodynamique', 'module_5b_cours', 'Cours : solution, courbes et temps caractéristique'], av: ['etablir-newton'] },
  { id: 'exploiter-newton', ref: '17.11', palier: 2, min: 35, nom: 'Exploiter l\'évolution de la température : température, date, temps caractéristique',
    cours: 'page 12, V.4', ex: ['cafe', 'canette'],
    q: 'Une soupe à 70 °C est dans une pièce à 20 °C. Son temps caractéristique est de 15 min. Au bout de combien de temps est-elle à 45 °C ?',
    r: l(`45 = (70 − 20) × ${et} + 20`, `${et} = ${fr('25', '50')} = 0,50`, '−' + fr('t', 'τ') + ' = ln(0,50)', 't = −15 × ln(0,50)', 't = 10 min'),
    pq: 'Les sujets donnent souvent l\'expression de la température : il faut savoir l\'utiliser dans les deux sens.',
    app: ['thermodynamique', 'module_5c_cours', 'Cours : durée pour atteindre une température'], av: [] },
  { id: 'sujet-montgolfiere', palier: 2, min: 55, nom: 'Traiter un sujet type bac : un vol en montgolfière',
    cours: 'parties I, II et III', ex: ['montgolfiere'],
    q: 'Refais les questions 3, 4, 8 et 11 de l\'{montgolfiere} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : l\'expression de la masse volumique, sa valeur pour l\'air froid et l\'air chaud, la durée du chauffage, puis le bilan à température constante.',
    pq: 'Un sujet complet réunit le gaz parfait et les bilans d\'énergie : on le garde pour quand les indispensables sont acquis.',
    app: ['thermodynamique', 'module_6', 'Exercices guidés'], av: ['microscopique', 'masse-volumique', 'bilan', 'resistance'] },
  { id: 'sujet-maison', palier: 2, min: 60, nom: 'Traiter un sujet type bac : rénover une maison',
    cours: 'parties II, III et V', ex: ['maison'],
    q: 'Refais les questions 3, 5, 9 et 12 de l\'{maison} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le flux avec deux résistances, le bilan sur un cycle de la pompe à chaleur, l\'équation différentielle, puis la durée calculée avec un logarithme.',
    pq: 'Un sujet complet : isolation, pompe à chaleur et loi de Newton. On le garde pour quand chaque partie est acquise.',
    app: null, av: ['resistance', 'resoudre-newton', 'exploiter-newton'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'volume-molaire', palier: 3, min: 20, nom: 'Calculer le volume molaire d\'un gaz',
    cours: 'page 2, I.5.b', ex: ['volume-molaire'],
    q: 'Exprime le volume molaire d\'un gaz parfait en fonction de la température et de la pression. Dépend-il de la nature du gaz ?',
    r: l(`V<sub>m</sub> = ${fr('V', 'n')}`, `V<sub>m</sub> = ${fr('R × T', 'P')}`) + 'Il ne dépend que de la température et de la pression : c\'est le même pour tous les gaz parfaits.',
    pq: 'C\'est une conséquence de l\'équation d\'état : la valeur est souvent donnée dans l\'énoncé.',
    app: ['thermodynamique', 'module_1c_cours', 'Cours : volume molaire et masse volumique d\'un gaz'], av: ['gaz-parfait'] },
  { id: 'terre', ref: '17.8', palier: 3, min: 45, nom: 'Faire le bilan radiatif de la Terre (albédo, effet de serre)',
    cours: 'pages 8 à 10, IV (calcul à savoir refaire)', ex: ['terre-calcul', 'albedo'],
    q: `La Terre reçoit en moyenne ${n('340 W·m<sup>−2</sup>')} et son albédo est de 0,30. Calcule sa température sans effet de serre. Donnée : ${n('p = σ × T<sup>4</sup>')} avec ${n('σ = 5,67 × ' + p10('−8') + ' W·m<sup>−2</sup>·K<sup>−4</sup>')}. Pourquoi la température réelle est-elle plus élevée ?`,
    r: l('p<sub>abs</sub> = (1 − 0,30) × 340', 'p<sub>abs</sub> = 238 W·m<sup>−2</sup>') + 'À l\'équilibre, la Terre émet autant qu\'elle absorbe :' + l('σ × T<sup>4</sup> = 238', `T<sup>4</sup> = ${fr('238', '5,67 × ' + p10('−8'))}`, 'T = 255 K, soit environ −18 °C') + 'Les gaz à effet de serre absorbent une partie du rayonnement infrarouge émis par le sol et en renvoient vers lui.',
    pq: 'Ton cours le dit : ce calcul est à savoir refaire. Mais il est rare dans les sujets et rien d\'autre ne s\'appuie dessus.',
    app: ['thermodynamique', 'module_4b_cours', 'Cours : température de la Terre'], av: [] },
  { id: 'sujet-rechauffement', palier: 3, min: 55, nom: 'Traiter un sujet long : la Terre se réchauffe',
    cours: 'parties I, II et IV', ex: ['rechauffement'],
    q: 'Refais les questions 3, 6, 9 et 11 de l\'{rechauffement} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le bilan de puissance, la masse de dioxyde de carbone dans un mètre cube d\'air, l\'effet qui s\'amplifie avec la fonte de la banquise, puis le flux reçu par l\'océan.',
    pq: 'Ce sujet porte surtout sur le bilan radiatif, avec de très grands nombres : il suppose que le reste est solide.',
    app: ['thermodynamique', 'module_4_simulation', 'Simulateur : bilan radiatif de la Terre'], av: ['gaz-parfait', 'bilan', 'flux', 'terre'] },
  { id: 'sujet-ballon-sonde', palier: 3, min: 60, nom: 'Traiter un sujet long sur plusieurs chapitres : un ballon-sonde dans la stratosphère',
    cours: 'parties I et V, plus lois de Newton, énergie et effet Doppler', ex: ['ballon-sonde'],
    q: 'Refais les questions 2, 7 et 8 de l\'{ballon-sonde} sans regarder ta première rédaction.',
    r: 'Compare avec la correction papier : le volume à 30 km d\'altitude, l\'équation différentielle établie, puis la date à laquelle les capteurs s\'arrêtent.',
    pq: 'Ce sujet demande aussi trois autres chapitres : c\'est un entraînement de fin d\'année.',
    app: null, av: ['gaz-parfait', 'convertir', 'resoudre-newton', 'exploiter-newton'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'gaz-parfait', 'energie-interne', 'premier-principe', 'flux',
  'masse-volumique', 'bilan',
  'resistance', 'etablir-newton', 'exploiter-newton',
  'terre'
];

PARCOURS.lancer({
  titre: 'Thermodynamique', chapitre: 'Physique, Tle spé, chapitre 17', numero: 17,
  cle: 'thermodynamique-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  feuille: 'Exercices-TSpe4',      // feuille papier suivie (sans cette ligne : celle de l'application)
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
