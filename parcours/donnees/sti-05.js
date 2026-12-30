/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 5 : flux et transferts thermiques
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
  ['modes', 'Températures et modes de transfert'],
  ['flux', 'Flux thermique'],
  ['paroi', 'Flux à travers une paroi'],
  ['resistance', 'Résistance thermique'],
  ['materiau', 'Trouver une épaisseur ou un matériau'],
  ['mur', 'Mur à deux couches'],
  ['vitrage', 'Simple ou double vitrage ?'],
  ['combles', 'Isoler des combles'],
  ['camion', 'Camion frigorifique'],
  ['atelier', 'Chauffer un atelier']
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
  { id: 'kelvin', ref: '5.1', palier: 0, min: 10, nom: 'Connaître l\'expression de la température en kelvins en fonction de la température en degrés Celsius',
    cours: 'page 1, « Échelles de température »', ex: ['modes:questions a et b'],
    q: 'Convertis 27 °C en kelvins, puis 250 K en degrés Celsius. Un écart de 10 °C vaut combien de kelvins ?',
    r: `${l('T = θ + 273', 'T = 27 + 273 = 300 K')}${l('θ = T − 273', 'θ = 250 − 273 = −23 °C')}Un écart de 10 °C vaut 10 K : les écarts sont les mêmes dans les deux échelles.`,
    pq: 'C\'est une formule du cours, très courte.',
    app: ['transferts-thermiques', 'module_1_cours', 'Cours : température et modes de transfert'], av: [] },
  { id: 'modes', ref: '5.2', palier: 0, min: 10, nom: 'Connaître et reconnaître les trois modes de transfert thermique',
    cours: 'page 1, « Transferts thermiques »', ex: ['modes:question c'],
    q: 'Nomme les trois modes de transfert thermique. Lequel peut se faire dans le vide ? Lequel traverse un mur plein ?',
    r: 'Conduction : de proche en proche dans la matière, sans déplacement de matière. C\'est elle qui traverse un mur.<br>Convection : par le déplacement d\'un gaz ou d\'un liquide.<br>Rayonnement : par des ondes électromagnétiques. C\'est le seul possible dans le vide.',
    pq: 'C\'est une connaissance du cours, souvent demandée au bac et sans calcul.',
    app: ['transferts-thermiques', 'module_1_cours', 'Cours : température et modes de transfert'], av: [] },
  { id: 'sens', ref: '5.3', palier: 0, min: 5, nom: 'Donner le sens d\'un transfert thermique',
    cours: 'page 1, « Transferts thermiques »', ex: ['modes:question d'],
    q: 'En hiver, il fait 19 °C dans une maison et 5 °C dehors. Dans quel sens se fait le transfert thermique à travers les murs ? Et si on ouvre un congélateur ?',
    r: 'Toujours du corps chaud vers le corps froid : de l\'intérieur vers l\'extérieur de la maison.<br>Pour le congélateur : de l\'air de la pièce vers l\'intérieur. Le froid n\'« entre » pas, c\'est la chaleur qui part.',
    pq: 'C\'est une règle du cours, courte, demandée souvent au bac.',
    app: ['transferts-thermiques', 'module_1_questions', 'Questions : température et transferts'], av: ['modes'] },
  { id: 'flux', ref: '5.4', palier: 0, min: 15, nom: 'Définir un flux thermique et connaître son expression en fonction de l\'énergie transférée et de la durée',
    cours: 'page 1, « Flux thermique »', ex: ['flux:questions a et b'],
    q: 'Qu\'est-ce qu\'un flux thermique ? Une paroi laisse passer 18 kJ en 2,0 min. Calcule le flux.',
    r: `C'est la puissance thermique qui traverse une paroi, en watts.${l(`Φ = ${fr('Q', 'Δt')}`, `Φ = ${fr('18 × 10<sup>3</sup>', '120')}`, 'Φ = 150 W')}`,
    pq: 'C\'est une définition et une formule du cours : le reste du chapitre s\'appuie dessus.',
    app: ['transferts-thermiques', 'module_2_cours', 'Cours : flux thermique'], av: [] },
  { id: 'flux-paroi', ref: '5.5', palier: 0, min: 15, nom: 'Connaître l\'expression du flux thermique en fonction de l\'écart de température et de la résistance thermique',
    cours: 'page 1, « Résistance thermique »', ex: ['paroi:questions a et b'],
    q: 'Un mur de résistance thermique 0,10 K·W<sup>−1</sup> sépare une pièce à 20 °C de l\'extérieur à 5 °C. Calcule le flux thermique.',
    r: `${l(`Φ = ${fr('T<sub>int</sub> − T<sub>ext</sub>', 'R<sub>th</sub>')}`, `Φ = ${fr('20 − 5', '0,10')}`, 'Φ = 150 W')}`,
    pq: 'C\'est une formule du cours, demandée souvent au bac.',
    app: ['transferts-thermiques', 'module_3_cours', 'Cours : résistance thermique d\'une paroi'], av: ['flux'] },
  { id: 'resistance', ref: '5.6', palier: 0, min: 15, nom: 'Connaître l\'expression de la résistance thermique en fonction de l\'épaisseur, de la conductivité thermique et de la surface',
    cours: 'page 1, « Résistance thermique »', ex: ['resistance'],
    q: 'Une plaque de bois a une épaisseur de 3,0 cm, une surface de 2,0 m<sup>2</sup> et une conductivité thermique de 0,15 W·m<sup>−1</sup>·K<sup>−1</sup>. Calcule sa résistance thermique. Que devient-elle si l\'épaisseur double ?',
    r: `${l(`R<sub>th</sub> = ${fr('e', 'λ × S')}`, `R<sub>th</sub> = ${fr('3,0 × 10<sup>−2</sup>', '0,15 × 2,0')}`, 'R<sub>th</sub> = 0,10 K·W<sup>−1</sup>')}L'épaisseur se met en mètres. Si elle double, la résistance double.`,
    pq: 'C\'est une formule du cours, demandée souvent au bac. L\'unité de la conductivité aide à la retrouver.',
    app: ['transferts-thermiques', 'module_3_cours', 'Cours : résistance thermique d\'une paroi'], av: [] },
  { id: 'couches', ref: '5.7', palier: 0, min: 15, nom: 'Connaître l\'expression de la résistance thermique totale d\'une paroi en fonction de celles de ses couches',
    cours: 'page 1, « Association de résistances thermiques »', ex: ['mur:question a'],
    q: 'Un mur est fait de trois couches, de résistances thermiques 0,010, 0,20 et 0,040 K·W<sup>−1</sup>. Calcule la résistance totale. Quelle couche isole le plus ?',
    r: `${l('R = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub>', 'R = 0,010 + 0,20 + 0,040', 'R = 0,25 K·W<sup>−1</sup>')}La deuxième couche isole le plus : sa résistance est la plus grande.`,
    pq: 'C\'est une règle du cours : un vrai mur a presque toujours plusieurs couches.',
    app: ['transferts-thermiques', 'module_4_cours', 'Cours : parois composées'], av: ['resistance'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'calculer', palier: 1, min: 25, nom: 'Isoler une grandeur et enchaîner les calculs : résistance, flux, énergie perdue',
    cours: 'page 1, « Flux thermique », puis « Résistance thermique »', ex: ['flux:questions c et d', 'paroi:questions c et d', 'mur:questions b et c'],
    q: 'Une porte laisse passer 60 W pour un écart de température de 15 °C. Calcule sa résistance thermique, puis l\'énergie qui la traverse en 10 h, en kWh.',
    r: `${l(`Φ = ${fr('ΔT', 'R<sub>th</sub>')} donc R<sub>th</sub> = ${fr('ΔT', 'Φ')}`, `R<sub>th</sub> = ${fr('15', '60')}`, 'R<sub>th</sub> = 0,25 K·W<sup>−1</sup>')}${l(`Φ = ${fr('Q', 'Δt')} donc Q = Φ × Δt`, 'Q = 60 × 10', 'Q = 600 Wh = 0,60 kWh')}`,
    pq: 'C\'est le geste de base du chapitre : isoler la bonne grandeur, puis passer du flux à l\'énergie.',
    app: ['transferts-thermiques', 'module_2_questions', 'Questions : flux thermique'], av: ['flux', 'flux-paroi', 'couches'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'conductivite', ref: '5.8', palier: 2, min: 20, nom: 'Déterminer ou comparer des conductivités thermiques pour identifier un matériau, isolant ou non',
    cours: 'page 1, « Résistance thermique »', ex: ['materiau:question b', 'camion:questions 2, 3 et 4'],
    q: 'Un panneau de 1,0 m<sup>2</sup> et de 4,0 cm d\'épaisseur a une résistance thermique de 1,0 K·W<sup>−1</sup>. Calcule sa conductivité thermique. Est-ce plutôt du béton (1,5 W·m<sup>−1</sup>·K<sup>−1</sup>) ou du polystyrène (0,04 W·m<sup>−1</sup>·K<sup>−1</sup>) ?',
    r: `${l(`R<sub>th</sub> = ${fr('e', 'λ × S')} donc λ = ${fr('e', 'R<sub>th</sub> × S')}`, `λ = ${fr('4,0 × 10<sup>−2</sup>', '1,0 × 1,0')}`, 'λ = 0,040 W·m<sup>−1</sup>·K<sup>−1</sup>')}C'est du polystyrène. Une conductivité faible veut dire que le matériau est un bon isolant.`,
    pq: 'Les sujets le demandent, mais il faut d\'abord savoir utiliser la formule de la résistance thermique.',
    app: ['transferts-thermiques', 'module_3_questions', 'Questions : résistance thermique'], av: ['resistance', 'calculer'] },
  { id: 'isolation', ref: '5.9', palier: 2, min: 25, nom: 'Proposer ou dimensionner une amélioration de l\'isolation',
    cours: 'page 1, « Résistance thermique », puis « Association »', ex: ['materiau:question a', 'vitrage'],
    q: 'Un mur de 10 m<sup>2</sup> a une résistance thermique de 0,10 K·W<sup>−1</sup>. On veut 0,50 K·W<sup>−1</sup> en ajoutant une laine de conductivité 0,040 W·m<sup>−1</sup>·K<sup>−1</sup>. Quelle épaisseur faut-il ?',
    r: `${l('R<sub>laine</sub> = 0,50 − 0,10 = 0,40 K·W<sup>−1</sup>', 'e = R<sub>laine</sub> × λ × S', 'e = 0,40 × 0,040 × 10', 'e = 0,16 m, soit 16 cm')}`,
    pq: 'C\'est la question de fin de sujet : elle réunit les couches et la formule de la résistance.',
    app: ['transferts-thermiques', 'module_4_questions', 'Questions : parois composées'], av: ['calculer', 'couches'] },
  { id: 'sujet-combles', palier: 2, min: 40, nom: 'Traiter un sujet type bac : isoler des combles',
    cours: 'page 1 en entier', ex: ['combles'],
    q: 'Refais les questions 2, 3 et 4 de l\'{combles} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : les épaisseurs en mètres, le flux, l\'énergie en kWh pour tout l\'hiver, puis l\'épaisseur de laine nécessaire.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['transferts-thermiques', 'module_4_questions', 'Questions : parois composées'], av: ['modes', 'sens', 'calculer', 'isolation'] },
  { id: 'sujet-camion', palier: 2, min: 40, nom: 'Traiter un sujet type bac : le camion frigorifique',
    cours: 'page 1 en entier', ex: ['camion'],
    q: 'Refais les questions 3, 5 et 6 de l\'{camion} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la conductivité à partir de la plaque testée, le flux à travers la caisse et son sens, puis la durée en heures.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['transferts-thermiques', 'module_3_questions', 'Questions : résistance thermique'], av: ['kelvin', 'sens', 'calculer', 'conductivite'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'sujet-atelier', palier: 3, min: 45, nom: 'Traiter un sujet long : chauffer un atelier',
    cours: 'page 1, plus les chapitres 1, 2 et 3', ex: ['atelier'],
    q: 'Refais les questions 1, 5 et 6 de l\'{atelier} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : les flux de deux parois différentes s\'additionnent, la pompe à chaleur consomme moins qu\'elle ne fournit, puis la puissance apparente donne l\'intensité.',
    pq: 'Ce sujet reprend aussi les puissances électriques et les batteries : il suppose que tout le reste est solide.',
    app: null, av: ['calculer'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['modes', 'flux-paroi', 'resistance', 'calculer', 'conductivite', 'isolation', 'sujet-atelier'];

PARCOURS.lancer({
  titre: 'Flux et transferts thermiques', chapitre: 'Physique, Tle STI2D, chapitre 5', numero: 5,
  cle: 'transferts-thermiques-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
