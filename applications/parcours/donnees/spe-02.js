/* ============================================================
   Parcours de travail, Tle spé, chapitre 2 : nomenclature
   Tout ce qui peut changer est ici (mode d'emploi : parcours/LISEZMOI.md).
   ============================================================ */
(function () {
'use strict';
const { n, l } = PARCOURS;      // n : écriture qui ne se coupe pas ; l : une ligne par écriture

/* ------------------------------------------------------------
   1. EXERCICES PAPIER : feuille du chapitre 2 (exercices 1 à 12), suivie par l'application nomenclature.
   Les exercices 1, 11 et 12 sont seulement sur papier. Le numéro affiché est la place dans cette liste.
   [nom court utilisé plus bas, titre de la feuille, titre affiché si différent]
   ------------------------------------------------------------ */
const EXERCICES = [
  ['interactifs', `Exercices interactifs`],
  ['topo-semi', `De la formule topologique à la semi-développée`],
  ['semi-topo', `De la formule semi-développée à la topologique`],
  ['groupes', `Reconnaître un groupe caractéristique`, `Groupes caractéristiques des exercices 2 et 3`],
  ['plusieurs-groupes', `Reconnaître un groupe caractéristique`, `Molécules à plusieurs groupes caractéristiques`],
  ['nom-semi', `Écrire une formule semi-développée à partir d'un nom`],
  ['nom-topo', `Écrire une formule topologique à partir d'un nom`],
  ['isomeres', `Isomères de constitution`],
  ['tableau', `Compléter le tableau`],
  ['cycliques', `Alcanes cycliques`],
  ['peg', `Polyéthylèneglycol`],
  ['neoprene', `Réaction de polymérisation`]
];

/* Écritures répétées */
const CH3 = 'CH<sub>3</sub>', CH2 = 'CH<sub>2</sub>', NH2 = 'NH<sub>2</sub>';
const mol = s => n(s);                          // une formule ne se coupe pas

/* ------------------------------------------------------------
   2. COMPÉTENCES, dans l'ordre où les travailler à l'intérieur d'un palier.
   Champs expliqués dans donnees/spe-10.js. Ne JAMAIS donner la réponse dans nom, q ou pq.
   ------------------------------------------------------------ */
const COMPETENCES = [
  /* ---------- Indispensable : à savoir ---------- */
  { id: 'liaisons', palier: 0, min: 10, nom: `Connaître le nombre de liaisons de chaque atome`,
    cours: 'page 1, remarque sur les doublets', ex: ['topo-semi'],
    q: `Combien de liaisons font les atomes H, C, N, O et Cl ? Combien ont-ils de doublets non liants ?`,
    r: `H : 1 liaison, aucun doublet non liant.<br>C : 4 liaisons, aucun doublet non liant.<br>N : 3 liaisons, 1 doublet non liant.<br>O : 2 liaisons, 2 doublets non liants.<br>Cl : 1 liaison, 3 doublets non liants.`,
    pq: `Ces nombres servent à écrire toutes les formules et à repérer une erreur d'un coup d'œil.`,
    app: ['nomenclature', 'module_1a_cours', 'Cours : combien de liaisons ?'], av: [] },
  { id: 'ecritures', ref: '2.1', palier: 0, min: 30, nom: `Lire et écrire les formules brute, semi-développée et topologique`,
    cours: 'page 1, I', ex: ['topo-semi', 'semi-topo'],
    q: `Que ne dessine-t-on pas dans une formule topologique ? Écris la formule brute et la formule topologique de ${mol(`${CH3}–${CH2}–CH(OH)–${CH3}`)}.`,
    r: `On ne dessine ni les atomes de carbone, ni les atomes d'hydrogène liés à un carbone.<br>Formule brute : C<sub>4</sub>H<sub>10</sub>O.<br>Formule topologique : une ligne brisée à quatre points (deux extrémités et deux sommets), avec OH accroché à l'un des deux sommets.`,
    pq: `C'est le vocabulaire de base de la chimie organique. Les sujets passent sans cesse d'une écriture à l'autre.`,
    app: ['nomenclature', 'module_1b_cours', 'Cours : les trois écritures'], av: ['liaisons'] },
  { id: 'familles', ref: '2.2', palier: 0, min: 30, nom: `Reconnaître les groupes caractéristiques et les familles fonctionnelles`,
    cours: 'page 3, tableau des familles', ex: ['interactifs', 'groupes'],
    q: `Donne la famille de chaque molécule : ${mol(`${CH3}–COOH`)} ; ${mol(`${CH3}–CO–${CH3}`)} ; ${mol(`${CH3}–CHO`)} ; ${mol(`${CH3}–COO–${CH3}`)} ; ${mol(`${CH3}–CO–${NH2}`)} ; ${mol(`${CH3}–${NH2}`)}.`,
    r: `Dans l'ordre : acide carboxylique (groupe carboxyle), cétone (groupe carbonyle), aldéhyde (groupe carbonyle, en bout de chaîne), ester (groupe ester), amide (groupe amide), amine (groupe amine).`,
    pq: `Ton cours le dit : ces familles sont à connaître par cœur. C'est la question la plus rentable du chapitre.`,
    app: ['nomenclature', 'flashcards', 'Flashcards : groupes et familles'], av: [] },
  { id: 'alcanes-lineaires', palier: 0, min: 10, nom: `Réciter les noms des dix premiers alcanes linéaires`,
    cours: 'page 2, II.1.a', ex: ['cycliques:molécule a'],
    q: `Récite dans l'ordre les noms des alcanes linéaires, de 1 à 10 atomes de carbone. Quelle est la formule brute générale d'un alcane ?`,
    r: `Méthane, éthane, propane, butane, pentane, hexane, heptane, octane, nonane, décane.<br>Formule générale : C<sub>n</sub>H<sub>2n+2</sub>.`,
    pq: `Ton cours le dit : à connaître par cœur. Le nom de toutes les autres molécules est construit à partir de ceux-là.`,
    app: ['nomenclature', 'module_2a_cours', 'Cours : les alcanes à chaîne linéaire'], av: [] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'plusieurs', palier: 1, min: 20, nom: `Repérer tous les groupes d'une molécule qui en contient plusieurs`,
    cours: 'page 3, tableau des familles', ex: ['plusieurs-groupes'],
    q: `La sérine a pour formule ${mol(`HO–${CH2}–CH(${NH2})–COOH`)}. Nomme ses groupes caractéristiques et les familles correspondantes.`,
    r: `–OH : groupe hydroxyle, famille des alcools.<br>–${NH2} : groupe amine, famille des amines.<br>–COOH : groupe carboxyle, famille des acides carboxyliques. Le OH de ce groupe n'est pas un alcool.`,
    pq: `Les molécules des sujets ont presque toujours plusieurs groupes. Il faut les repérer tous, sans découper un groupe en deux.`,
    app: ['nomenclature', 'module_3_entourer', 'Atelier : entourer les groupes'], av: ['familles'] },
  { id: 'numeroter', palier: 1, min: 20, nom: `Choisir la chaîne principale et la numéroter dans le bon sens`,
    cours: 'page 2, II.2, et page 3, première phrase', ex: ['tableau:lignes 2 et 3'],
    q: `Dans un alcane ramifié, comment choisis-tu la chaîne principale ? Dans quel sens la numérotes-tu ? Qu'est-ce qui change si la molécule porte un groupe caractéristique ?`,
    r: `La chaîne principale est la chaîne carbonée la plus longue.<br>On numérote dans le sens qui donne les plus petits numéros aux ramifications.<br>Avec un groupe caractéristique, la chaîne principale contient le carbone de ce groupe et c'est lui qui doit avoir le plus petit numéro possible.`,
    pq: `C'est la première étape pour nommer toutes les familles. Une erreur ici fausse tout le nom.`,
    app: ['nomenclature', 'module_2b_cours', 'Cours : nommer un alcane ramifié'], av: ['alcanes-lineaires'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'acides-esters', ref: '2.5', palier: 2, min: 30, nom: `Nommer ou représenter un acide carboxylique, un ester`,
    cours: 'page 3, lignes acide carboxylique et ester', ex: ['nom-semi:molécules e et f', 'nom-topo:molécules d, e et f', 'tableau:lignes 6, 10 et 12'],
    q: `Nomme ${mol(`${CH3}–${CH2}–COO–${CH3}`)}. Écris la formule semi-développée de l'acide 2-méthylpropanoïque.`,
    r: `Propanoate de méthyle : la partie qui contient C=O donne « propanoate », la partie liée à l'oxygène simple donne « méthyle ».` + l(`Acide 2-méthylpropanoïque :`, `${CH3}–CH(${CH3})–COOH`) + 'Le carbone du groupe carboxyle porte le numéro 1.',
    pq: `Les esters et les acides sont les molécules les plus fréquentes dans les synthèses. Il faut d'abord savoir numéroter une chaîne.`,
    app: ['nomenclature', 'module_3e_cours', 'Cours : nommer les esters, amines et amides'], av: ['familles', 'numeroter'] },
  { id: 'trois-ecritures', palier: 2, min: 30, nom: `Donner toutes les écritures d'une molécule à partir de son nom`,
    cours: 'pages 1 à 3', ex: ['tableau:lignes 6 et 12', 'nom-topo:molécules d, e et f'],
    q: `Écris la formule semi-développée de l'acide 2-méthylbutanoïque, puis sa formule brute. Dessine ensuite sa formule topologique.`,
    r: l(`${CH3}–${CH2}–CH(${CH3})–COOH`, 'C<sub>5</sub>H<sub>10</sub>O<sub>2</sub>') + `Formule topologique : une chaîne de quatre carbones, le groupe COOH à une extrémité (son carbone est le n° 1) et un trait de plus sur le carbone n° 2.`,
    pq: `Il faut enchaîner le nom, la formule et le décompte des atomes : c'est ce que les sujets demandent en début d'exercice.`,
    app: ['nomenclature', 'module_1_conversion', 'Atelier : changer d\'écriture'], av: ['ecritures', 'acides-esters'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'alcools', ref: '2.4', palier: 3, min: 30, nom: `Nommer ou représenter un alcool, un alcène, un aldéhyde, une cétone`,
    cours: 'page 3, lignes alcène, alcool, aldéhyde et cétone', ex: ['nom-semi:molécules a à d', 'nom-topo:molécules a à c', 'tableau:lignes 1, 4, 5, 7, 9, 11 et 13'],
    q: `Nomme : ${mol(`${CH3}–CH(OH)–${CH2}–${CH3}`)} ; ${mol(`${CH3}–${CH2}–CHO`)} ; ${mol(`${CH3}–CO–${CH2}–${CH3}`)} ; ${mol(`${CH3}–CH=CH–${CH3}`)}.`,
    r: `Dans l'ordre : butan-2-ol, propanal, butanone (ou butan-2-one), but-2-ène.<br>Le carbone d'un aldéhyde est toujours le n° 1 : on n'écrit pas son numéro.`,
    pq: `Les sujets donnent le plus souvent le nom. Le trouver toi-même demande d'avoir bien compris la numérotation.`,
    app: ['nomenclature', 'module_3d_cours', 'Cours : nommer alcènes, alcools, aldéhydes, cétones et acides carboxyliques'], av: ['familles', 'numeroter'] },
  { id: 'alcanes', ref: '2.3', palier: 3, min: 20, nom: `Nommer un alcane ramifié ou cyclique, ou le représenter à partir de son nom`,
    cours: 'page 2, II.2', ex: ['tableau:lignes 2 et 3', 'cycliques'],
    q: `Nomme ${mol(`${CH3}–CH(${CH3})–${CH2}–${CH2}–${CH3}`)}. Écris la formule semi-développée du 2,2-diméthylbutane.`,
    r: '2-méthylpentane.' + l(`2,2-diméthylbutane :`, `${CH3}–C(${CH3})<sub>2</sub>–${CH2}–${CH3}`),
    pq: `Les alcanes n'apparaissent presque jamais seuls dans les sujets : ce qui compte, c'est la méthode de numérotation.`,
    app: ['nomenclature', 'module_2_nommer', 'Atelier : nommer un alcane'], av: ['numeroter'] },
  { id: 'amines-amides', ref: '2.6', palier: 3, min: 30, nom: `Nommer ou représenter une amine, un amide, un halogénoalcane`,
    cours: 'page 3, lignes amine, amide et halogénoalcane', ex: ['nom-semi:molécules g à j', 'nom-topo:molécules g et h', 'tableau:lignes 8 et 14 à 18'],
    q: `Nomme : ${mol(`${CH3}–${CH2}–${NH2}`)} ; ${mol(`${CH3}–CO–NH–${CH3}`)} ; ${mol(`${CH3}–CHCl–${CH3}`)}. Que signifie la lettre N dans un nom ?`,
    r: `Dans l'ordre : éthanamine, N-méthyléthanamide, 2-chloropropane.<br>La lettre N signifie que la ramification est portée par l'atome d'azote.`,
    pq: `Reconnaître ces familles suffit le plus souvent. Leur nom complet est rarement demandé.`,
    app: ['nomenclature', 'module_3e_cours', 'Cours : nommer les esters, amines et amides'], av: ['familles', 'numeroter'] },
  { id: 'isomerie', ref: '2.7', palier: 3, min: 30, nom: `Reconnaître et trouver des isomères de constitution`,
    cours: 'page 4, IV.1', ex: ['isomeres'],
    q: `Que sont deux isomères de constitution ? Écris les formules semi-développées de trois isomères de formule brute C<sub>3</sub>H<sub>6</sub>O<sub>2</sub> : un acide et deux esters.`,
    r: `Ils ont la même formule brute, mais des formules semi-développées différentes.` + l(`${CH3}–${CH2}–COOH`, `${CH3}–COO–${CH3}`, `HCOO–${CH2}–${CH3}`),
    pq: `La définition est courte, mais trouver tous les isomères demande de la méthode. Rien d'autre ne s'appuie dessus.`,
    app: ['nomenclature', 'module_1_isomeres', 'Atelier : trouver tous les isomères'], av: ['ecritures'] },
  { id: 'polymeres', ref: '2.8', palier: 3, min: 25, nom: `Passer d'un polymère à son motif et à son monomère`,
    cours: 'page 5, IV.2', ex: ['peg', 'neoprene'],
    q: `Qu'est-ce qu'un polymère ? Le polyéthylène s'écrit ${mol(`–(${CH2}–${CH2})<sub>n</sub>–`)}. Donne son motif et son monomère. Est-il naturel ou synthétique ?`,
    r: `Un polymère est une très grande molécule, formée par la répétition d'un même motif.<br>Motif : ${mol(`–${CH2}–${CH2}–`)}.<br>Monomère : l'éthène, ${mol(`${CH2}=${CH2}`)}.<br>Il est synthétique : il est fabriqué par l'être humain.`,
    pq: `C'est rare dans les sujets, et rien d'autre dans le chapitre ne s'appuie dessus.`,
    app: null, av: ['ecritures'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = [
  'ecritures', 'familles', 'alcanes-lineaires',
  'plusieurs', 'numeroter',
  'acides-esters',
  'alcools', 'isomerie'
];

PARCOURS.lancer({
  titre: 'Nomenclature', chapitre: 'Chimie, Tle spé, chapitre 2', numero: 2,
  cle: 'nomenclature-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
