/* ============================================================
   Parcours de travail, Tle STI2D, chapitre 17 : spectre d'un signal périodique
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
  ['periode', 'Période et fréquence'],
  ['mesurer', 'Mesurer une période'],
  ['harmoniques', 'Fréquences des harmoniques'],
  ['lire', 'Lire un spectre'],
  ['associer', 'Associer signaux et spectres'],
  ['construire', 'Construire un spectre'],
  ['enceinte', 'Une enceinte de mauvaise qualité'],
  ['moteur', 'Reconnaître un moteur au bruit'],
  ['lampe', 'Le courant d\'une lampe à LED'],
  ['pompe', 'Surveiller une pompe'],
  ['eolienne', 'Les vibrations d\'une éolienne']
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
  { id: 'periode', ref: '17.1', palier: 0, min: 15, nom: 'Mesurer une période et connaître l\'expression de la fréquence en fonction de la période',
    cours: 'page 2, « Quand on a le signal en fonction du temps »', ex: ['periode', 'mesurer'],
    q: 'Sur un enregistrement, cinq périodes durent 20 ms. Calcule la période, puis la fréquence. Pourquoi mesurer plusieurs périodes ?',
    r: `${l(`T = ${fr('20', '5')} = 4,0 ms`, `f = ${fr('1', 'T')}`, `f = ${fr('1', '4,0 × 10<sup>−3</sup>')}`, 'f = 250 Hz')}Mesurer plusieurs périodes donne un résultat plus précis.`,
    pq: 'C\'est une formule du cours, demandée dans plus de la moitié des sujets.',
    app: ['spectre-signal', 'module_3a_cours', 'Cours : fréquence d\'un signal'], av: [] },
  { id: 'decomposition', ref: '17.2', palier: 0, min: 15, nom: 'Connaître la décomposition d\'un signal périodique : composante continue, fondamental, harmoniques',
    cours: 'page 1, « Analyse de Fourier », puis « Spectre d\'un signal »', ex: ['construire:questions a et b'],
    q: 'En quoi peut-on décomposer un signal périodique ? Que sont le fondamental et la composante continue ? Où se lisent-ils sur un spectre ?',
    r: 'En une somme de sinusoïdes : le fondamental et les harmoniques, plus une composante continue.<br>Le fondamental a la même fréquence que le signal : c\'est la première raie après zéro.<br>La composante continue est la valeur moyenne du signal : elle se lit à 0 Hz.',
    pq: 'C\'est la définition centrale du chapitre : sans elle, on ne peut pas lire un spectre.',
    app: ['spectre-signal', 'module_1_cours', 'Cours : analyse de Fourier'], av: ['periode'] },
  { id: 'rang', ref: '17.3', palier: 0, min: 15, nom: 'Connaître l\'expression de la fréquence d\'une harmonique en fonction de son rang et de la fréquence du fondamental',
    cours: 'page 1, « Relation entre les harmoniques et le fondamental »', ex: ['harmoniques'],
    q: 'Un signal a une fréquence de 120 Hz. Calcule la fréquence de l\'harmonique de rang 4. Quel est le rang de l\'harmonique à 1200 Hz ?',
    r: `${l('f<sub>n</sub> = n × f<sub>1</sub>', 'f<sub>4</sub> = 4 × 120 = 480 Hz', `n = ${fr('1200', '120')} = 10`)}`,
    pq: 'C\'est une formule du cours, demandée souvent, ici et dans le chapitre sur le son.',
    app: ['spectre-signal', 'module_2b_cours', 'Cours : rang d\'un harmonique'], av: ['decomposition'] },
  { id: 'sinusoidal', ref: '17.5', palier: 0, min: 10, nom: 'Relier signal et spectre et reconnaître le spectre d\'un signal sinusoïdal',
    cours: 'page 1, « Spectre d\'un signal »', ex: ['associer', 'construire:question c'],
    q: 'À quoi ressemble le spectre d\'un signal sinusoïdal ? Et celui d\'un signal périodique non sinusoïdal ? Deux signaux de même fréquence ont-ils forcément le même spectre ?',
    r: 'Sinusoïdal : une seule raie, à la fréquence du signal.<br>Non sinusoïdal : plusieurs raies, le fondamental et des harmoniques.<br>Non : la fréquence donne la position des raies, mais la forme du signal change leur hauteur.',
    pq: 'C\'est une connaissance du cours, qui répond en une phrase à des questions de bac.',
    app: ['spectre-signal', 'module_1_simulation', 'Simulateur : synthèse de Fourier'], av: ['decomposition'] },

  /* ---------- Indispensable : à savoir faire ---------- */
  { id: 'lire', ref: '17.4', palier: 1, min: 20, nom: 'Lire un spectre : fondamental, harmoniques, amplitudes, fréquence du signal',
    cours: 'page 2, « Quand on a le spectre »', ex: ['lire'],
    q: 'Un spectre a des raies à 0 Hz (1,0 V), 50 Hz (4,0 V), 100 Hz (2,0 V) et 200 Hz (0,5 V). Donne la valeur moyenne, la fréquence et la période du signal, puis le rang de la dernière raie.',
    r: `Valeur moyenne : 1,0 V. Fondamental : 50 Hz, c'est aussi la fréquence du signal.${l(`T = ${fr('1', '50')} = 0,020 s`, `n = ${fr('200', '50')} = 4`)}`,
    pq: 'C\'est le geste de base du chapitre, demandé dans un sujet sur quatre.',
    app: ['spectre-signal', 'module_2a_cours', 'Cours : lire un spectre'], av: ['periode', 'rang'] },

  /* ---------- Réussir au bac ---------- */
  { id: 'bande', ref: '17.6', palier: 2, min: 20, nom: 'Trouver la bande de fréquences nécessaire pour transmettre un signal',
    cours: 'page 2, « Déterminer l\'intervalle de fréquence nécessaire »', ex: ['enceinte'],
    q: 'Un signal de 300 Hz contient les harmoniques de rang 1 à 5. Quelle bande de fréquences faut-il pour le transmettre en entier ? Que devient le son si on ne transmet que jusqu\'à 1000 Hz ?',
    r: `${l('f<sub>5</sub> = 5 × 300 = 1500 Hz')}Il faut transmettre de 300 Hz à 1500 Hz.<br>Jusqu'à 1000 Hz, on garde les rangs 1 à 3 : le son est déformé, mais sa fréquence reste 300 Hz.`,
    pq: 'C\'est une application du cours, utile dans les sujets une fois le rang des harmoniques compris.',
    app: ['spectre-signal', 'module_3b_cours', 'Cours : bande passante'], av: ['rang'] },
  { id: 'moteur', palier: 2, min: 20, nom: 'Reconnaître une machine à partir de la fréquence de son bruit',
    cours: 'page 2, « Savoir exploiter les graphiques »', ex: ['moteur'],
    q: 'Un ventilateur à 4 pales tourne à 1200 tr/min. Calcule sa fréquence de rotation en hertz, puis la fréquence de passage des pales.',
    r: `${l(`f = ${fr('1200', '60')} = 20 Hz`, 'f<sub>pales</sub> = 4 × 20 = 80 Hz')}`,
    pq: 'Il faut relier un signal à une machine réelle : c\'est un raisonnement de sujet type bac.',
    app: ['spectre-signal', 'module_3_questions', 'Questions : exploiter les graphiques'], av: ['periode', 'rang'] },
  { id: 'sujet-lampe', palier: 2, min: 45, nom: 'Traiter un sujet type bac : le courant d\'une lampe à LED',
    cours: 'pages 1 et 2', ex: ['lampe'],
    q: 'Refais les questions 1, 2 et 4 de l\'{lampe} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la période lue sur le signal, les deux arguments pour dire si le courant est sinusoïdal, puis les rangs calculés avec le fondamental.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['spectre-signal', 'module_2_questions', 'Questions : le spectre'], av: ['sinusoidal', 'lire'] },
  { id: 'sujet-pompe', palier: 2, min: 45, nom: 'Traiter un sujet type bac : surveiller une pompe',
    cours: 'pages 1 et 2', ex: ['pompe'],
    q: 'Refais les questions 1, 3 et 4 de l\'{pompe} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la conversion des tours par minute en hertz, le rang de chaque raie, puis la raie due au passage des pales.',
    pq: 'Un sujet complet réunit tout le chapitre : on le garde pour quand les indispensables sont acquis.',
    app: ['spectre-signal', 'module_3_questions', 'Questions : exploiter les graphiques'], av: ['lire', 'bande', 'moteur'] },

  /* ---------- Aller plus loin ---------- */
  { id: 'distorsion', ref: '17.7', palier: 3, min: 15, nom: 'Calculer un taux de distorsion harmonique avec la formule donnée',
    cours: 'pas dans le cours : la formule est donnée dans l\'énoncé', ex: ['lampe:questions 5 et 6'],
    q: `Un spectre donne a<sub>1</sub> = 50 mA, a<sub>3</sub> = 12 mA et a<sub>5</sub> = 9,0 mA. Calcule le taux de distorsion. Donnée : τ = ${fr('√(a<sub>3</sub><sup>2</sup> + a<sub>5</sub><sup>2</sup>)', 'a<sub>1</sub>')}. Que vaut-il pour un signal sinusoïdal ?`,
    r: `${l(`τ = ${fr('√(12<sup>2</sup> + 9,0<sup>2</sup>)', '50')}`, `τ = ${fr('15', '50')}`, 'τ = 0,30')}Pour un signal sinusoïdal, il n'y a pas d'harmoniques : le taux vaut 0.`,
    pq: 'La formule n\'est pas à connaître et la question est rare : il suffit de bien lire les amplitudes.',
    app: ['spectre-signal', 'module_4', 'Exercices du chapitre'], av: ['lire'] },
  { id: 'sujet-eolienne', palier: 3, min: 45, nom: 'Traiter un sujet long : les vibrations d\'une éolienne',
    cours: 'pages 1 et 2, plus les chapitres 1, 7 et 8', ex: ['eolienne'],
    q: 'Refais les questions 1, 3 et 5 de l\'{eolienne} sans regarder ta première rédaction.',
    r: 'Compare avec la correction : la fréquence de rotation très petite, la vitesse de rotation qui donne la résonance, puis le couple à partir de la puissance.',
    pq: 'Ce sujet reprend aussi la rotation, la puissance et l\'énergie cinétique : il suppose que tout le reste est solide.',
    app: null, av: ['lire', 'moteur'] }
];

/* ------------------------------------------------------------
   3. QUESTIONS DU GUIDE : pour chaque palier, les compétences testées pour savoir où en est l'élève
   ------------------------------------------------------------ */
const TEST = ['periode', 'decomposition', 'rang', 'lire', 'bande', 'sujet-lampe', 'sujet-eolienne'];

PARCOURS.lancer({
  titre: 'Spectre d\'un signal périodique', chapitre: 'Physique, Tle STI2D, chapitre 17', numero: 17,
  cle: 'spectre-signal-parcours',      // suivi gardé dans le navigateur : <dossier de l'application>-parcours
  exercices: EXERCICES, competences: COMPETENCES, test: TEST
});
})();
