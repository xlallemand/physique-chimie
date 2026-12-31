// Contenu rédigé de docs/comparateur-incertitudes.html (voir comparateur.js).
//
// THEMES : le menu de gauche, un groupe par thème, une ligne par notion ou par page.
//   t      titre de la ligne
//   type   'cours' (par défaut), 'activite', 'questions', 'fiche', 'exercices'
//   p      page de chaque niveau, dans l'ordre Tle spé, Tle STI2D, 1re spé, 2de, séparées par des espaces ('-' : absente)
//          'm3bc#1' = module_3b_cours, 2e étape ; 'f1#0,2' = fiche_1, 1re et 3e parties
//   v      version : même lettre = même trame (barre continue du menu) ; lettres différentes = traité autrement.
//          « = » (mot pour mot) et « ≈ » ne sont pas écrits ici : ils sont calculés à partir des pages.
//   i      résumé affiché dans la colonne de droite : liste de
//            [genre, texte, niveaux]                genre : def, for, reg, not, met, ex
//            { q: [..], h: texte, n: niveaux }      question posée : numéro (0 = 1re question) à chaque niveau ; n si d'autres pages la posent aussi
//            { x: { spe: [[n° d'exercice, texte]], … }, h: titre }   exercices
//          texte : une phrase, ou un objet par niveau { spe, sti, pre, sec } ; tle = spe et sti, base = pre et sec
//          niveaux : 'xx--' = présent en spé et en STI2D (par défaut : tous ceux de la ligne)
// Les espaces insécables sont ajoutées par comparateur.js.
//
// ORDRE : ordre d'affichage des niveaux dans les deux comparateurs (celui de l'écriture ci-dessus reste Tle spé, Tle STI2D, 1re spé, 2de).
'use strict';

const SIG = 'σ<sub>n−1</sub>', XR = 'x<sub>ref</sub>', XE = 'x<sub>exp</sub>', RAC = '√';

const THEMES = [
  { t: 'La mesure varie', l: [
    { t: 'Variabilité d\'une mesure', p: '- - m1c#0 m1c#0', v: '--AA', i: [
      ['def', '<b>Variabilité</b> : si tu mesures deux fois la même grandeur, tu ne trouves pas toujours la même valeur. C\'est normal.'],
      ['not', 'Trois origines : l\'opérateur, l\'instrument, le protocole.'],
      ['ex', 'Longueur d\'une table mesurée par huit groupes. À toi : un chronomètre.']] },
    { t: 'Mesures resserrées ou étalées', p: '- - - m1c#1', v: '---A', i: [
      ['def', '<b>Dispersion</b> : elle dit si les mesures sont proches les unes des autres.'],
      ['not', 'Mesures resserrées : peu dispersées. Mesures étalées : très dispersées.'],
      ['ex', 'Un volume mesuré par deux groupes, sur des points. À toi : deux listes de masses.']] },
    { t: 'Instrument et protocole', p: '- - m1c#1 m1c#2', v: '--AA', i: [
      ['not', 'Un instrument plus précis donne des mesures plus resserrées.'],
      ['not', 'La façon de mesurer compte autant que l\'instrument.'],
      ['met', 'Mesurer 10 périodes d\'un coup, puis diviser par 10 : l\'erreur due au temps de réaction est divisée par 10.'],
      ['ex', '50 mL d\'eau avec un bécher, une éprouvette, une fiole jaugée ; période d\'un pendule. À toi : épaisseur d\'une feuille.']] },
    { t: 'Questions', type: 'questions', p: '- - m1q m1q', v: '--AA', i: [
      { q: ['-', '-', 0, 0], h: 'Pourquoi les groupes ne trouvent-ils pas la même valeur ?' },
      { q: ['-', '-', 1, [2, 6, 8]], h: 'Choisir l\'instrument qui donne les mesures les moins dispersées.' },
      { q: ['-', '-', 5, [4, 7]], h: 'Choisir le protocole qui donne les mesures les moins dispersées.' },
      { q: ['-', '-', '-', [1, 3]], h: 'Quel groupe a les mesures les plus dispersées ? Sur des points, puis sur des listes.' },
      { q: ['-', '-', '-', 5], h: 'Mesures resserrées, étalées ou décalées : que dire de la série ?', n: '--xx' },
      { q: ['-', '-', '-', 9], h: 'Vrai ou faux sur la variabilité et la dispersion.' }] },
    { t: 'Fiche', type: 'fiche', p: '- - f1#0 f1#0,1,2,3', v: '--AB', i: [
      ['def', 'Variabilité.'],
      ['not', 'Dispersion : mesures resserrées ou étalées.', '---x'],
      ['not', 'Rôle de l\'instrument et du protocole.'],
      ['not', 'Mesures décalées par un appareil mal réglé.', '---x']] }] },

  { t: 'Exploiter une série de mesures', l: [
    { t: 'Histogramme', p: '- - m1c#2 m2c#0', v: '--AA', i: [
      ['def', '<b>Histogramme</b> : il montre comment les mesures se répartissent.'],
      ['reg', 'En abscisse, la grandeur mesurée. En ordonnée, le nombre de mesures qui ont donné cette valeur.'],
      ['ex', { pre: 'Distance focale d\'une lentille. À toi : volume à l\'équivalence.', sec: 'Longueur d\'une feuille. À toi : période d\'un pendule.' }]] },
    { t: 'Lire la dispersion sur un histogramme', p: '- - - m2c#1', v: '---A', i: [
      ['not', 'Histogramme étroit : mesures peu dispersées. Histogramme large : mesures très dispersées.'],
      ['met', 'Pour comparer deux histogrammes, vérifie d\'abord que les axes ont les mêmes graduations.'],
      ['ex', 'Volume d\'eau, deux groupes. À toi : température de l\'eau.']] },
    { t: 'Moyenne', p: 'm2c#0 m2c#0 - m2c#2', v: 'AA-B', i: [
      ['def', '<b>Moyenne</b> x̄ : la meilleure estimation de la grandeur.'],
      ['for', { tle: 'x̄ = 1 / n Σ x<sub>i</sub>', sec: 'x̄ = somme des mesures / nombre de mesures' }],
      ['met', { tle: 'Calcul à la calculatrice seulement.', sec: 'Calcul à la main sur quatre mesures.' }],
      ['ex', { tle: 'Cinq pesées du même objet.', sec: 'Quatre pesées d\'un caillou. À toi : quatre volumes.' }]] },
    { t: 'Écart-type', p: 'm2c#0 m2c#0 m1c#3 m2c#3', v: 'AABB', i: [
      ['def', `<b>Écart-type</b> : l'écart typique d'une mesure à la moyenne. Il chiffre la dispersion.`],
      ['for', `${SIG} = ${RAC}(1 / (n − 1) Σ (x<sub>i</sub> − x̄)<sup>2</sup>)`, 'xx--'],
      ['not', 'Même unité que les mesures. Petit écart-type : mesures resserrées ; grand écart-type : mesures étalées.', '--xx'],
      ['ex', { tle: 'Cinq pesées du même objet.', pre: 'Deux histogrammes de célérité du son. À toi : période d\'un son.', sec: 'Deux histogrammes de volume. À toi : température de l\'eau.' }]] },
    { t: 'Lire l\'écran d\'une calculatrice', p: 'm2c#0 m2c#0 m1c#4 m2c#4', v: 'AABB', i: [
      ['reg', 'Deux écarts-types s\'affichent : prends toujours le plus grand (s, sx ou Sx).'],
      ['met', 'Repère la moyenne x̄, l\'écart-type et le nombre de mesures n.'],
      ['ex', { tle: 'Cinq pesées. À toi : deux écrans (pendule, pile), puis choisir entre s et σ.', base: 'Cinq pesées. À toi : deux écrans (pendule, pile).' }]] },
    { t: 'Lire une feuille de tableur', p: '- - m1c#5 m2c#5', v: '--AA', i: [
      ['def', '<b>Cellule</b> : une case, repérée par sa colonne et sa ligne (C1). <b>Formule</b> : elle commence par « = ».'],
      ['for', '=MOYENNE(…)<br>=ECARTYPE.STANDARD(…)<br>=NB.SI(…)'],
      ['ex', 'Cinq pesées d\'un caillou. À toi : huit températures, puis ranger les formules.']] },
    { t: 'Ma calculatrice', type: 'activite', p: 'm2cal#0 m2cal#0 m1cal#0 m2cal#0', v: 'AAAA', i: [
      ['met', 'Mode d\'emploi pour 9 modèles : NumWorks, Texas Instruments, Casio.'],
      ['met', 'Taper une série, lire la moyenne et l\'écart-type.'],
      ['met', 'Calculer ensuite l\'incertitude-type de la moyenne.', 'xx--'],
      ['reg', 'Page réussie après deux séries traitées sans afficher la réponse.']] },
    { t: 'Atelier : histogramme au tableur', type: 'activite', p: '- - m1tab#0 m2tab#0', v: '--AA', i: [
      ['met', 'Taper les formules de la moyenne, de l\'écart-type et du nombre de mesures par valeur.'],
      ['met', 'Choisir le bon graphique, puis refaire l\'histogramme sur un vrai tableur.'],
      ['ex', { pre: 'Douze distances focales.', sec: 'Douze périodes d\'un pendule.' }]] },
    { t: 'Questions', type: 'questions', p: 'm2q m2q m1q m2q', v: 'AABB', i: [
      { q: [1, 1, 7, 6], h: 'Écran de calculatrice : quelle ligne donne l\'écart-type à garder ?' },
      { q: [3, 3, 8, 7], h: 'Taper une série : quelle est la moyenne ?' },
      { q: [4, 4, 9, 8], h: `Même série : quel est l'écart-type ${SIG} ?` },
      { q: [0, 0, '-', '-'], h: 'Rôle de l\'écart-type : que chiffre-t-il, comment change-t-il ?' },
      { q: [2, 2, '-', '-'], h: 'Le nombre n affiché est faux : que s\'est-il passé ?' },
      { q: [9, 9, '-', '-'], h: 'Un résultat bizarre sur l\'écran : quelle est la cause ?' },
      { q: ['-', '-', 2, [0, 4]], h: 'Lire un histogramme : nombre de mesures, valeur la plus fréquente.' },
      { q: ['-', '-', 3, 1], h: 'Construire un histogramme.' },
      { q: ['-', '-', 4, 2], h: 'Comparer deux séries : la plus dispersée, le plus petit écart-type.' },
      { q: ['-', '-', 6, [5, 9]], h: 'Tableur : choisir la bonne formule.' },
      { q: ['-', '-', '-', 3], h: 'Calculer une moyenne à la main.' }] },
    { t: 'Fiche', type: 'fiche', p: 'f2#1 f2#1 f1#1,2,3 f2#0,1,2,3', v: 'AABB', i: [
      ['met', 'Tableau des calculatrices : où lire la moyenne et l\'écart-type.', 'xx--'],
      ['def', 'Histogramme.', '--xx'],
      ['reg', 'Calculatrice : prends le plus grand des deux écarts-types affichés.'],
      ['def', 'Moyenne et écart-type.', '--xx'],
      ['for', 'Moyenne : somme des mesures / nombre de mesures.', '---x'],
      ['for', 'Formules du tableur.', '--xx']] }] },

  { t: 'Incertitude-type et écriture d\'un résultat', l: [
    { t: 'Vocabulaire', p: 'm1c#0 m1c#0 - -', v: 'AA--', i: [
      ['def', `<b>Valeur mesurée</b> ${XE} pendant l'expérience.`],
      ['def', { spe: `<b>Valeur de référence</b> ${XR} (étiquette, table de données).`, sti: `<b>Valeur de référence</b> ${XR} (constructeur, notice, table de données).` }],
      ['def', '<b>Incertitude-type</b> u(x) : elle estime la variabilité de la mesure. Même unité que x.'],
      ['def', '<b>Incertitude relative</b> u(x) / x : sans unité, souvent en %. Plus elle est faible, moins la mesure est dispersée.'],
      ['ex', { spe: 'Intensité de pesanteur. À toi : un sérum physiologique.', sti: 'Intensité de pesanteur. À toi : une batterie.' }]] },
    { t: 'Ce que veut dire l\'incertitude-type', p: 'm1c#1 m1c#1 m2c#0 m3c#0', v: 'AABB', i: [
      ['def', '<b>Incertitude-type</b> u(x) : elle estime la variabilité de la mesure. Elle donne une idée de l\'étendue des valeurs que l\'on peut raisonnablement donner à x.', '--xx'],
      ['def', '<b>Loi normale</b> (courbe de Gauss) : beaucoup de valeurs près du centre, peu loin.', 'xx--'],
      ['reg', '68 % de chances à moins de 1 u(x), 95 % à moins de 2 u(x), 99,7 % à moins de 3 u(x).', 'xx--'],
      ['reg', 'Barre de x − 2 u(x) à x + 2 u(x) : environ 95 % de chances de contenir la vraie valeur.', '--xx'],
      ['not', 'Petite u(x) : mesure précise. Grande u(x) : mesure peu précise.', '--xx'],
      ['ex', { tle: 'Masse m = 22,83 g : intervalle à 68 %. À toi : un volume.', pre: 'Concentration en masse. À toi : tracer la barre (distance focale), comparer deux groupes.', sec: 'Volume. À toi : tracer la barre (période), comparer deux groupes.' }]] },
    { t: 'Écrire un résultat', p: 'm1c#2 m1c#2 m2c#2 m3c#2', v: 'AAAA', i: [
      ['reg', 'u(x) s\'arrondit à 2 chiffres significatifs, x à la même dernière décimale.'],
      ['reg', 'Écriture : « x = … avec l\'incertitude-type u(x) = … », avec les unités.'],
      ['not', 'Le nombre de chiffres doit être en accord avec la précision de la mesure.'],
      ['not', 'Ajouter des zéros si besoin : 0,54 g devient 0,5400 g.', 'xx--'],
      ['def', '<b>Signe ±</b> : il annonce la tolérance (ou précision) d\'un appareil, jamais u(x).', 'xxx-'],
      ['ex', { spe: 'Masse, volume. À toi : température, longueur d\'onde.', sti: 'Masse, volume. À toi : température, puissance.', pre: 'Masse, volume. À toi : période, célérité.', sec: 'Masse, volume. À toi : période, célérité (vitesse) du son.' }]] },
    { t: 'Questions', type: 'questions', p: 'm1q m1q m2q m3q', v: 'AABB', i: [
      { q: [6, 6, 7, 6], h: 'Arrondir l\'incertitude-type à 2 chiffres significatifs.' },
      { q: [[7, 8], [7, 8], 8, [7, 8]], h: 'Écrire un résultat comme dans un compte rendu.' },
      { q: [9, 9, 9, 9], h: 'Trouver l\'erreur dans le résultat écrit par un élève.' },
      { q: [1, 1, 0, 0], h: 'Sens et unité de u(x).' },
      { q: [3, 3, '-', 2], h: { tle: 'Quelle mesure est la moins dispersée, en valeur relative ?', sec: 'Trois barres : quelle mesure est la plus précise ? la moins précise ?' }, n: 'xxxx' },
      { q: [0, 0, '-', '-'], h: `Associer chaque valeur à ${XR}, ${XE} ou u(x).` },
      { q: [2, 2, '-', '-'], h: 'Calculer une incertitude relative, en %.' },
      { q: [4, 4, '-', '-'], h: 'Donner l\'intervalle à 68 %.' },
      { q: [5, 5, '-', '-'], h: 'Loi normale : quelle proportion des mesures dans l\'intervalle ?' },
      { q: ['-', '-', 1, [1, 5]], h: 'Tracer la barre de 2 u(x) de chaque côté.' }] },
    { t: 'Fiche', type: 'fiche', p: 'f1#0,1,2 f1#0,1,2 f2#0,2 f3#0,2', v: 'AABB', i: [
      ['def', 'Incertitude-type u(x).'],
      ['def', `Vocabulaire : ${XE}, ${XR}, incertitude relative.`, 'xx--'],
      ['reg', 'Loi normale : 68 %, 95 %, 99,7 %.', 'xx--'],
      ['reg', 'Barre de 2 u(x) de chaque côté.', '--xx'],
      ['reg', 'Écrire un résultat.'],
      ['not', 'Signe ± : une tolérance, jamais u(x).', 'xxx-']] }] },

  { t: 'Plusieurs mesures : type A', l: [
    { t: 'Obtenir u(x) avec une série', p: 'm2c#1 m2c#1 m2c#1 m3c#1', v: 'AAAA', i: [
      ['def', '<b>Évaluation de type A</b> (approche statistique) : une série de mesures de la même grandeur, dans les mêmes conditions.', 'xxx-'],
      ['for', { tle: `Une mesure : u(x) = ${SIG}`, pre: `Une mesure : u(x) = ${SIG}`, sec: 'Une mesure : u(x) = écart-type' }],
      ['for', { tle: `La moyenne de n mesures : u(x̄) = ${SIG} / ${RAC}n`, pre: `La moyenne de n mesures : u(x̄) = ${SIG} / ${RAC}n`, sec: `La moyenne de n mesures : u(x̄) = écart-type / ${RAC}n (formule toujours fournie)` }],
      ['not', 'Le résultat d\'une série est sa moyenne. Plus il y a de mesures, plus elle est précise.'],
      ['ex', { spe: 'Cinq pesées. À toi : un titrage.', sti: 'Cinq pesées. À toi : tension d\'une batterie.', pre: 'Célérité du son (n = 9). À toi : volume à l\'équivalence.', sec: 'Une masse (n = 16). À toi : un volume (n = 25).' }]] },
    { t: 'Simulateur : répéter une mesure', type: 'activite', p: 'rep#0 rep#0 rep#0 rep#0', v: 'AAAA', i: [
      ['not', 'L\'histogramme se construit mesure après mesure : à 1 000 mesures, la courbe en cloche apparaît.'],
      ['not', 'Faire plus de mesures : l\'incertitude-type d\'une mesure reste constante, celle de la moyenne diminue.'],
      ['not', 'Changer de protocole ou d\'instrument réduit les deux.'],
      ['not', 'Un appareil mal réglé décale toutes les mesures.'],
      ['ex', 'Sept défis, dont : combien de mesures au bécher pour égaler une seule mesure à la pipette jaugée ? Période d\'un pendule, volume prélevé, célérité (vitesse) du son.']] },
    { t: 'Questions', type: 'questions', p: 'm2q m2q m2q m3q', v: 'AABB', i: [
      { q: [7, 7, 6, 4], h: 'Calculer l\'incertitude-type de la moyenne, écart-type et n donnés.' },
      { q: [8, 8, 5, 3], h: { tle: 'On fait 4, 9 ou 100 fois plus de mesures : que devient u ?', base: 'Plus ou moins de mesures, autre instrument : que deviennent l\'écart-type et u ?' } },
      { q: [5, 5, 4, '-'], h: 'Calculer u pour la moyenne de la série déjà traitée.' },
      { q: [6, 6, '-', '-'], h: 'Écrire le résultat de cette série.' },
      { q: ['-', '-', [2, 3], '-'], h: 'Taper une série : moyenne, puis écart-type (revu du module 1).', n: 'xxxx' }] },
    { t: 'Fiche', type: 'fiche', p: 'f2#0,2 f2#0,2 f2#1 f3#1', v: 'AABB', i: [
      ['def', 'Évaluation de type A.', 'xxx-'],
      ['for', 'Une mesure, ou la moyenne de n mesures : les deux formules, l\'une sous l\'autre.'],
      ['reg', 'La formule est fournie par l\'énoncé.', '---x'],
      ['ex', 'Un exemple complet, de la série au résultat.', 'xx--']] }] },

  { t: 'Une seule mesure : type B', l: [
    { t: 'Type A ou type B ?', p: '- - m3c#0 -', v: '--A-', i: [
      ['def', '<b>Type A</b> : une série de mesures, tu utilises l\'écart-type.'],
      ['def', '<b>Type B</b> : une seule mesure, tu utilises les caractéristiques de l\'instrument (graduation, notice).'],
      ['ex', 'À toi : classer des situations.']] },
    { t: 'Instrument gradué', p: 'm3ac#1 m3ac#1 m3c#1 -', v: 'AAB-', i: [
      ['def', '<b>Graduation</b> : la valeur d\'une division de l\'appareil.'],
      ['for', { tle: `u(x) = graduation / ${RAC}3 : la seule formule à connaître.`, pre: `u(x) = graduation / ${RAC}3 : fournie par l'énoncé.` }],
      ['met', 'Compter les intervalles entre deux nombres pour trouver la graduation.', '--x-'],
      ['ex', { spe: 'Thermomètre. À toi : éprouvette, burette.', sti: 'Thermomètre. À toi : éprouvette, manomètre.', pre: 'Éprouvette. À toi : thermomètre.' }]] },
    { t: 'Formule fournie : tolérance, notice', p: 'm3ac#0 m3ac#0 m3c#2 -', v: 'AAB-', i: [
      ['def', { tle: '<b>Tolérance</b> Δ, aussi appelée <b>précision</b> : annoncée par le signe ±, sur l\'appareil ou dans sa notice.', pre: '<b>Tolérance</b> t (verrerie jaugée) et <b>précision</b> Δ (affichage numérique) : annoncées par le signe ±.' }],
      ['for', { tle: `Verrerie jaugée, notice : u(x) = Δ / ${RAC}3`, pre: `Verrerie jaugée : u(x) = t / ${RAC}3 ; affichage numérique : u(x) = Δ / ${RAC}3` }],
      ['for', `Règle, deux lectures : u(L) = graduation / ${RAC}6`, 'xx--'],
      ['for', `Balance, plus petite valeur affichée d : u(m) = d / (2 × ${RAC}3)`, 'xx--'],
      ['reg', 'Ces formules sont fournies par l\'énoncé : remplace, puis calcule.'],
      ['ex', { spe: 'Règle, pipette jaugée. À toi : fiole jaugée, balance.', sti: 'Règle, thermomètre. À toi : sonomètre, balance.', pre: 'Pipette jaugée. À toi : balance.' }]] },
    { t: 'Le digit', p: 'm3bc#0 m3bc#0 - -', v: 'AA--', i: [
      ['def', '<b>Digit</b> : une unité du dernier chiffre affiché.'],
      ['not', 'Sur un calibre trop grand, un digit vaut plus : la mesure est moins précise.'],
      ['ex', 'Écrans de 12,47 V, 245,3 mA, 4,68 kΩ… À toi : thermomètre, wattmètre, ampèremètre.']] },
    { t: 'De la notice à l\'incertitude-type', p: 'm3bc#1 m3bc#1 - -', v: 'AA--', i: [
      ['for', 'Δ = ± (0,5 % + 3 digits) : pourcentage de la valeur lue + digits convertis dans l\'unité.'],
      ['for', `u(x) = Δ / ${RAC}3, formule fournie par l'énoncé.`],
      ['not', 'Autres écritures : ± 0,5 °C ; ± 2 % ; ± (0,8 % + 2 dgt).'],
      ['ex', 'Voltmètre, ampèremètre. À toi : thermomètre numérique, ohmmètre, wattmètre.']] },
    { t: 'Choisir la bonne ligne de la notice', p: 'm3b2c#0 m3b2c#0 - -', v: 'AA--', i: [
      ['not', 'La précision d\'un multimètre dépend de la fonction et du calibre.'],
      ['met', 'Cherche la fonction, puis le calibre, puis lis Δ sur cette ligne.'],
      ['ex', 'Tension continue, calibre 200 V. À toi : intensité d\'un panneau solaire, calibre 10 A.']] },
    { t: 'Questions', type: 'questions', p: 'm3q m3q m3q -', v: 'AAB-', i: [
      { q: [0, 0, 0, '-'], h: 'Classer des situations : type A ou type B.' },
      { q: [1, '-', '-', '-'], h: 'Appliquer une formule fournie (règle, balance, verrerie).', n: 'x-x-' },
      { q: ['-', 1, '-', '-'], h: 'Aucune formule fournie : choisir la bonne.' },
      { q: [4, 2, '-', '-'], h: 'Instrument gradué, aucune formule fournie : calculer u, puis écrire le résultat.' },
      { q: ['-', '-', [2, 5], '-'], h: 'Instrument gradué, formule fournie : calculer u.' },
      { q: ['-', 3, [3, 6], '-'], h: { sti: 'Notice simple (± 1,5 dB) : calculer u, puis écrire le résultat.', pre: 'Notice : tolérance t ou précision Δ donnée, calculer u.' } },
      { q: [2, 4, '-', '-'], h: 'Que vaut un digit sur cet écran ? Que valent plusieurs digits ?' },
      { q: ['-', [5, 8], '-', '-'], h: 'Notice avec pourcentage et digits : calculer Δ, puis u, puis écrire le résultat.' },
      { q: [3, 6, '-', '-'], h: 'Multimètre : choisir la bonne ligne de la notice, puis calculer.' },
      { q: ['-', 7, '-', '-'], h: 'Trouver l\'erreur d\'un élève dans le calcul de Δ.' },
      { q: ['-', 9, 7, '-'], h: { sti: 'Deux appareils : lequel est le plus précis ?', pre: 'Quel instrument donne la plus petite incertitude-type ?' } },
      { q: ['-', '-', [1, 4], '-'], h: 'Lire une graduation, puis une valeur, sur une échelle dessinée.' },
      { q: ['-', '-', 8, '-'], h: 'Écrire le résultat, u(x) donnée.', n: 'xxxx' },
      { q: ['-', '-', 9, '-'], h: 'Tracer la barre de 2 u(x) de chaque côté.', n: '--xx' }] },
    { t: 'Fiche', type: 'fiche', p: 'f3#0,1 f3#0,1 f3#0,1,2 -', v: 'AAB-', i: [
      ['def', 'Type A ou type B.', '--x-'],
      ['for', 'Formules du type B, fournies ou à connaître.'],
      ['met', 'Notice : digit, pourcentage, Δ, puis u.', 'xx--'],
      ['ex', 'Un exemple complet.', '--x-']] }] },

  { t: 'Grandeur calculée et sources d\'erreur', l: [
    { t: 'Formule d\'incertitude composée', p: 'm3cc#0 - - -', v: 'A---', i: [
      ['for', `u(G) / G = ${RAC}((u(L) / L)<sup>2</sup> + (u(V) / V)<sup>2</sup> + …), formule fournie par l'énoncé.`],
      ['met', 'Calcule l\'incertitude relative, puis multiplie par G.'],
      ['ex', 'Concentration en masse d\'une solution. À toi : un titrage.']] },
    { t: 'Simulation de Monte-Carlo', p: 'm3cc#1 m4ac#0 - -', v: 'AB--', i: [
      ['def', '<b>Simulation de Monte-Carlo</b> : tirer au hasard chaque grandeur mesurée, calculer G, recommencer un très grand nombre de fois.'],
      ['reg', 'Moyenne → G. Écart-type → u(G), sans diviser par √N.'],
      ['met', { spe: 'Compléter un programme Python : valeurs, incertitudes-types ou tolérances.', sti: 'Lire l\'affichage de l\'outil numérique, puis arrondir.' }],
      ['ex', { spe: 'Concentration en masse. À toi : masse volumique.', sti: 'Puissance P = U × I. À toi : une vitesse.' }]] },
    { t: 'Se servir de l\'outil numérique', p: '- m4ac#1 - -', v: '-A--', i: [
      ['met', 'Place les valeurs et les incertitudes-types, lance la simulation, écris le résultat.'],
      ['reg', `La précision Δ n'est pas l'incertitude-type : calcule d'abord u = Δ / ${RAC}3.`],
      ['ex', 'À toi : vitesse d\'un véhicule, résistance d\'un capteur.']] },
    { t: 'Simulateur : incertitude composée', type: 'activite', p: 'm3sim#0 m4out#0 - -', v: 'AB--', i: [
      ['met', { spe: 'Recopier les données (incertitude-type ou tolérance), lancer, écrire le résultat.', sti: 'Glisser les étiquettes dans l\'outil, lancer, écrire le résultat.' }],
      ['met', { spe: 'Trouver la source principale, puis choisir le matériel.', sti: 'Enlever une incertitude à la fois pour trouver la source principale, puis choisir une amélioration.' }],
      ['ex', { spe: 'Huit défis : concentration, titrage (2), pipette ou éprouvette, puis montages son, pendule, laser et titrage. Mode libre.', sti: 'Huit situations : puissance, vitesse, résistance, énergie, deux rendements, puis montages son et pendule.' }]] },
    { t: 'Questions : grandeur calculée', type: 'questions', p: 'm3q m4q - -', v: 'AB--', i: [
      { q: [9, 0, '-', '-'], h: { spe: 'Que fait le programme de Monte-Carlo ?', sti: 'À quoi sert l\'outil ? Que se passe-t-il si tu relances ?' } },
      { q: [8, 4, '-', '-'], h: 'Lire la moyenne et l\'écart-type affichés, puis écrire le résultat.' },
      { q: [5, '-', '-', '-'], h: 'Dilution : calculer l\'incertitude relative avec la formule composée.' },
      { q: [6, '-', '-', '-'], h: 'Passer de l\'incertitude relative à u, puis écrire le résultat.' },
      { q: [7, '-', '-', '-'], h: 'Compléter le programme Python.' },
      { q: ['-', [1, 2], '-', '-'], h: 'Deux situations : glisser les valeurs dans l\'outil, lancer, écrire le résultat.' },
      { q: ['-', 3, '-', '-'], h: 'Que placer dans l\'outil : Δ ou u ?' }] },
    { t: 'Trouver la source d\'erreur principale', p: 'm4bc#0 m4bc#0 - -', v: 'AA--', i: [
      ['met', 'Calcule u(x) / x pour chaque grandeur mesurée : la plus grande désigne la source qui pèse le plus.'],
      ['reg', 'Ne compare pas des incertitudes-types qui n\'ont pas la même unité.'],
      ['met', 'Vérification avec l\'outil : enlève une incertitude et regarde si u baisse beaucoup.', '-x--'],
      ['ex', { spe: 'Titrage. À toi : célérité du son.', sti: 'Puissance d\'un moteur. À toi : même situation dans l\'outil, énergie pour chauffer de l\'eau.' }]] },
    { t: 'Améliorer le protocole', p: 'm4bc#1 m4bc#1 - -', v: 'AA--', i: [
      ['met', 'Agis d\'abord sur la source qui pèse le plus.'],
      ['not', 'Trois moyens : un meilleur instrument, une plus grande valeur mesurée, plusieurs mesures.'],
      ['ex', { spe: 'Titrage. À toi : célérité du son.', sti: 'Chauffage de l\'eau. À toi : puissance d\'un moteur.' }]] },
    { t: 'Questions : sources d\'erreur', type: 'questions', p: 'm4q m4q - -', v: 'AA--', i: [
      { q: [5, [5, 6], '-', '-'], h: { spe: 'Quelle grandeur pèse le plus dans l\'incertitude ?', sti: 'Quelle grandeur pèse le plus ? Par le calcul, puis avec l\'outil.' } },
      { q: [6, 7, '-', '-'], h: 'Diagramme des incertitudes relatives : sur quoi agir en priorité ?' },
      { q: [7, 8, '-', '-'], h: 'Quelle proposition améliore le plus la mesure ?' },
      { q: [8, 9, '-', '-'], h: 'Trier des modifications : utile ou presque sans effet.' },
      { q: [9, '-', '-', '-'], h: 'Combien de mesures faut-il pour atteindre une u donnée ?' }] },
    { t: 'Fiche : grandeur calculée', type: 'fiche', p: 'f3#2,3 f4#0 - -', v: 'AB--', i: [
      ['for', 'Formule d\'incertitude composée, fournie.', 'x---'],
      ['met', { spe: 'Monte-Carlo : que compléter, que lire.', sti: 'Outil numérique : que placer, que lire.' }]] },
    { t: 'Fiche : sources d\'erreur', type: 'fiche', p: 'f4#1,2 f4#1,2 - -', v: 'AA--', i: [
      ['met', 'Comparer les incertitudes relatives.'],
      ['not', 'Les trois moyens d\'améliorer un protocole.']] }] },

  { t: 'Comparer à une valeur de référence', l: [
    { t: 'Calculer l\'écart : z', p: 'm4ac#0 m5ac#0 - -', v: 'AA--', i: [
      ['def', { spe: '<b>z-score</b> : nombre d\'incertitudes-types qui séparent la mesure de la référence. Sans unité.', sti: '<b>Écart en nombre d\'incertitudes-types</b> z, aussi appelé z-score. Sans unité.' }],
      ['for', { spe: `z = |${XE} − ${XR}| / u(x), à connaître.`, sti: 'z = |valeur mesurée − valeur de référence| / incertitude-type, souvent donnée.' }],
      ['ex', { spe: 'Intensité de pesanteur. À toi : célérité du son.', sti: 'Panneau photovoltaïque. À toi : célérité (vitesse) du son.' }]] },
    { t: 'Conclure : compatible ou non', p: 'm4ac#1 m5ac#1 m4c#0 m4c#0', v: 'AABB', i: [
      ['reg', { tle: 'z ≤ 2 : mesure compatible avec la valeur de référence. z > 2 : mesure non compatible.', base: `${XR} dans la barre de 2 u(x) : mesure compatible. En dehors : mesure non compatible.` }],
      ['def', `<b>Valeur de référence</b> ${XR} : elle vient d'une table de données, d'une étiquette ou d'un constructeur.`, '--xx'],
      ['not', 'Un seuil plus faible que 2 est plus exigeant.', 'x---'],
      ['not', 'Deux façons de faire baisser z : se rapprocher de la référence, ou une u(x) plus grande, qui ne rend pas la mesure meilleure.', 'xx--'],
      ['ex', { spe: 'Un sérum. À toi : vitamine C, deux groupes.', sti: 'Batterie d\'un robot. À toi : électrolyseur, deux groupes.', pre: 'Sérum glucosé, température de fusion. À toi : laser, solution ancienne.', sec: 'Pendule, cube d\'aluminium. À toi : un liquide inconnu, un solide qui fond.' }]] },
    { t: 'Expliquer un désaccord', p: 'm4ac#1 m5ac#1 m4c#1 m4c#1', v: 'AABB', i: [
      ['not', 'Quatre causes : appareil mal réglé, erreur de manipulation ou de lecture, u estimée trop petite, référence qui ne correspond pas à l\'expérience.'],
      ['not', 'Une barre longue contient plus facilement la référence : compatible, mais moins précis.', '--xx'],
      ['ex', { tle: 'Une liste, sans exemple ni question.', pre: 'Célérité du son, trois groupes. À toi : distance focale, trois groupes.', sec: 'Célérité (vitesse) du son, trois groupes. À toi : eau qui bout, trois groupes.' }]] },
    { t: 'Mesures resserrées, mais décalées', p: 'm4ac#2 m5ac#2 m4c#2 m1c#3', v: 'AAAA', i: [
      ['not', 'Un appareil mal réglé décale toutes les mesures dans le même sens.'],
      ['not', 'Des mesures resserrées ne sont pas forcément justes.'],
      ['ex', 'Une masse de 100 g sur deux balances. À toi : une troisième balance.']] },
    { t: 'Des mots différents, le même calcul', p: '- m5bc#0 - -', v: '-A--', i: [
      ['not', 'Compatible, conforme, en accord, validé : à chaque fois, calcule z et compare-le à 2.'],
      ['ex', 'À toi : trier des questions de bac.']] },
    { t: 'Trouver les trois valeurs', p: '- m5bc#1 - -', v: '-A--', i: [
      ['not', 'Constructeur, notice, modèle, norme : valeur de référence. Valeur relevée, moyenne : valeur mesurée.'],
      ['ex', 'Énergie prévue par un modèle. À toi : un poêle à granulés.']] },
    { t: 'Répondre avec les mots du sujet', p: '- m5bc#2 - -', v: '-A--', i: [
      ['met', 'Trois éléments : la valeur de z, la comparaison à 2, la conclusion avec les mots de la question.'],
      ['met', 'Deux mesures à comparer : l\'une joue le rôle de la référence.'],
      ['ex', 'Une résistance marquée 100,0 Ω. À toi : un isolant, deux mesures d\'éclairement.']] },
    { t: 'Questions', type: 'questions', p: 'm4q m5q m4q m4q', v: 'AABB', i: [
      { q: [3, 6, [0, 4], [0, 4]], h: { tle: 'Trois groupes sur un graphique : lequel n\'est pas compatible ?', base: 'Graphique : la mesure est-elle compatible avec la référence ?' } },
      { q: [0, 0, '-', '-'], h: { spe: 'Reconnaître la formule du z-score.', sti: 'Que veut dire z ?' } },
      { q: [[1, 2], [3, 4], '-', '-'], h: { spe: 'Calculer z, puis conclure.', sti: 'Calculer z, puis choisir la conclusion à écrire sur la copie.' } },
      { q: [4, 7, '-', '-'], h: 'Comment évolue z quand l\'écart ou u(x) change ?' },
      { q: ['-', [1, 5], '-', '-'], h: 'Questions de bac : calculer u, écrire le résultat ou comparer avec z ?' },
      { q: ['-', 2, '-', '-'], h: 'Placer les trois valeurs de l\'énoncé dans la formule, calculer, conclure.' },
      { q: ['-', 8, '-', '-'], h: 'Trouver l\'erreur dans une copie.' },
      { q: ['-', 9, '-', '-'], h: 'Comparer deux mesures entre elles.' },
      { q: ['-', '-', [1, 2, 7], [1, 2, 7]], h: 'Tracer la barre, puis conclure.' },
      { q: ['-', '-', 3, 3], h: 'Trois groupes : compatible ou non, un par un.' },
      { q: ['-', '-', 5, 5], h: 'Mesures resserrées, étalées ou décalées : que dire de la série ?' },
      { q: ['-', '-', 6, 6], h: 'Mesure non compatible : trier les explications possibles.' },
      { q: ['-', '-', 8, 8], h: 'Une barre plus longue rend-elle la mesure meilleure ?' },
      { q: ['-', '-', 9, 9], h: 'Trois barres : la mesure la plus précise, la moins précise.', n: 'xxxx' }] },
    { t: 'Fiche', type: 'fiche', p: 'f4#0 f5#0,1,2 f4#0,1,2 f4#0,1,2', v: 'ABCC', i: [
      ['for', 'Formule de z et seuil 2.', 'xx--'],
      ['met', 'Méthode graphique : la barre, puis la valeur de référence.', '--xx'],
      ['not', 'Les causes d\'un désaccord.'],
      ['not', 'Mesures décalées par un appareil mal réglé.', 'xxx-'],
      ['met', 'Reconnaître la question, puis rédiger.', '-x--']] }] },

  { t: 'Exercices', l: [
    { t: 'Liste des exercices', type: 'exercices', p: 'm5 m6 m5 m5', v: 'ABCD', i: [
      { h: 'Série complète : moyenne, écart-type, u, écriture, comparaison', x: { spe: [[1, 'masse d\'un comprimé']], sti: [[1, 'batterie d\'un robot'], [11, 'panneau photovoltaïque (type bac)']], pre: [[2, 'sérum glucosé']], sec: [[3, 'célérité (vitesse) du son, écart-type donné']] } },
      { h: 'Incertitude-type d\'une moyenne, écart-type donné', x: { sti: [[2, 'passage d\'un train']], pre: [[3, 'célérité du son, deux protocoles']] } },
      { h: 'Histogramme, moyenne, écart-type', x: { pre: [[1, 'distance focale d\'une lentille']], sec: [[2, 'période d\'un pendule']] } },
      { h: 'Comparer des instruments par leur dispersion', x: { sec: [[1, 'bécher ou éprouvette']] } },
      { h: 'Type B : choisir le matériel', x: { spe: [[3, 'préparer une solution de glucose'], [5, 'pipette ou éprouvette']], sti: [[3, 'refroidir une boisson, deux thermomètres']], pre: [[4, 'préparer une solution, éprouvette ou fiole']] } },
      { h: 'Notice d\'un appareil : Δ, u, puis comparaison', x: { spe: [[7, 'panneau solaire, deux multimètres (type bac)']], sti: [[4, 'dégivrage d\'un pare-brise'], [5, 'poêle à granulés'], [6, 'douche solaire']] } },
      { h: 'Grandeur calculée, z et amélioration du protocole', x: { spe: [[2, 'mesurer g avec un pendule, formule composée'], [4, 'célérité du son, programme Python'], [6, 'fraîcheur d\'un lait, titrage (type bac)']], sti: [[7, 'effaroucheur d\'oiseaux, outil numérique'], [8, 'rendement d\'un panneau solaire, outil numérique'], [9, 'trou de forage, relation fournie']] } },
      { h: 'Rendement et comparaison avec z', x: { sti: [[10, 'électrolyseur (type bac)']] } },
      { h: 'Identifier un corps avec la barre', x: { pre: [[5, 'température de fusion d\'un solide']], sec: [[4, 'masse volumique d\'un métal']] } },
      { h: 'Trois groupes sur le même graphique', x: { pre: [[6, 'titrage du diiode']], sec: [[5, 'trois récipients']] } },
      { h: 'Expliquer un désaccord', x: { sec: [[6, 'eau qui bout en montagne']] } }] }] },
];

/* ---------- Ordre d'affichage : tout ce qui est écrit niveau par niveau est réordonné ici ---------- */
const ECRIT = ['spe', 'sti', 'pre', 'sec'], ORDRE = ['sec', 'pre', 'spe', 'sti'];
const ranger = x => ORDRE.map(a => x[ECRIT.indexOf(a)]), rangerMot = s => s && ranger(s).join('');
THEMES.forEach(t => t.l.forEach(r => {
  r.p = ranger(r.p.split(' ')).join(' ');
  r.v = rangerMot(r.v);
  r.i.forEach(i => {
    if (i.q) i.q = ranger(i.q);
    if (i.n) i.n = rangerMot(i.n);
    if (Array.isArray(i) && i[2]) i[2] = rangerMot(i[2]);
  });
}));

module.exports = { THEMES, ORDRE };
