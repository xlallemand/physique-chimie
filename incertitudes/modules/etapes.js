/* ============================================================
   Étapes de cours communes à la 2de et à la 1re spécialité (moteur assets/cours.js).
   Chaque fonction INC.ETAPES.nom(titre, …données) renvoie une étape (c) => carte ; les exemples et les valeurs
   sont donnés par la page de chaque niveau.
     variabilite(t), resserre(t), instrument(t)   la mesure varie ; dispersion ; influence de l'instrument et du protocole
     histogramme(t, D1, D2)       D = { txt, L, vals, dec, nom, unite }
     dispersion(t, P)             P = { nom, unite, dec, vals, a: [titre, eff], b: [titre, eff] } : deux histogrammes
     moyenne(t, D1, D2)           moyenne : le calcul est montré, l'élève reconnaît le bon calcul et la bonne valeur
     ecartType(t, P)              deux histogrammes et leurs écarts-types
     sens(t, C1, C2)              signification de l'incertitude-type : barre de 2 u(x) de chaque côté
     comparer(t, C1, C2, L)       C1 compatible, C2 non compatible ; L : situations d'« À toi »
     interpreter(t, G)            G = { nom, unite, ref, lignes, txt } : plusieurs groupes sur le même graphique
   Les étapes communes aux quatre applications (lire une calculatrice ou un tableur, évaluer u, écrire un résultat,
   mesures décalées, « À retenir ») sont dans lecture.js, à charger avant ce fichier.
   ============================================================ */
(function () {
  'use strict';
  const INC = window.INC, { exemple } = window.COURS;
  const { o, fr, rac, demo, versCours, fmt, cs, SIG, stats, compter, etaler, figHisto, figBarre, partieHisto, partieBarre, partieConclure, figC, P95, proche, fq } = INC;
  const lst = (L, dec, U) => INC.ecrireSerie(L, dec).replace('</p>', ` (en ${U})</p>`);
  const h = (D, x) => figHisto(Object.assign({ vals: D.vals, eff: compter(D.L, D.vals), dec: D.dec, nom: D.nom, unite: D.unite }, x));

  /* ---------- Histogramme ---------- */
  const histogramme = (t, D1, D2) => c => {
    const k = c.carte(t), e1 = compter(D1.L, D1.vals), e2 = compter(D2.L, D2.vals), i1 = e1.indexOf(Math.max(...e1)), i2 = e2.indexOf(Math.max(...e2));
    c.ajouter(k, `<div class="cours-bloc"><p>Un <b>histogramme</b> montre d'un coup d'œil comment les mesures se répartissent.</p>
        <div class="cle"><p>En abscisse : la grandeur mesurée.</p><p>En ordonnée : le <b>nombre de mesures</b> qui ont donné cette valeur.</p></div></div>
      ${exemple(`<p>${D1.txt}</p>${lst(D1.L, D1.dec, D1.unite)}${h(D1)}<p>La valeur ${fmt(D1.vals[i1], D1.dec)} ${D1.unite} a été trouvée ${e1[i1]} fois : sa colonne monte jusqu'à ${e1[i1]}.</p>`)}`);
    c.aToi(k, [{ titre: 'Construis un histogramme', enonce: `<p>${D2.txt}</p>${lst(D2.L, D2.dec, D2.unite)}`, parties: [
      versCours(partieHisto(D2)),
      versCours(fq.choix('Quelle valeur a été trouvée le plus souvent ?', D2.vals.map((v, i) => o('v' + i, `${fmt(v, D2.dec)} ${D2.unite}`)), 'v' + i2, { melanger: false, colonne: false, indice: 'Cherche la colonne la plus haute.', solution: `<p>${fmt(D2.vals[i2], D2.dec)} ${D2.unite} : ${e2[i2]} mesures.</p>` })) ] }]);
    return k;
  };

  /* ---------- Dispersion lue sur deux histogrammes ---------- */
  const deux = (P, x) => `<div class="inc-figs2">${[P.a, P.b].map((s, i) => figHisto(Object.assign({ vals: P.vals, eff: s[1], dec: P.dec, nom: P.nom, unite: P.unite, titre: s[0], max: Math.max(...P.a[1], ...P.b[1]), haut: 210 }, x && x[i]))).join('')}</div>`;
  const dispersion = (t, P) => c => {
    const k = c.carte(t);
    c.ajouter(k, `<div class="cours-bloc"><div class="cle"><p>Histogramme <b>étroit</b> : les mesures sont resserrées, peu dispersées.</p><p>Histogramme <b>large</b> : les mesures sont étalées, très dispersées.</p></div>
        <p>Pour comparer deux histogrammes, vérifie d'abord que les axes ont les mêmes graduations.</p></div>
      ${exemple(`<p>${P.txt}</p>${deux(P)}<p>L'histogramme de droite est plus large : ses mesures sont plus dispersées.</p>`)}`);
    c.aToi(k, [{ titre: 'Compare', enonce: `<p>${P.txt2}</p>${deux(P.p2)}`, parties: [
      versCours(fq.choix('Quelles mesures sont les moins dispersées ?', [o('a', P.p2.a[0]), o('b', P.p2.b[0])], P.p2.bon, { melanger: false, indice: 'Cherche l\'histogramme le plus étroit, pas le plus haut.', solution: '<p>Son histogramme est le plus étroit.</p>' })) ] }]);
    return k;
  };

  /* ---------- Moyenne ---------- */
  const moyenne = (t, D1, D2) => c => {
    const k = c.carte(t), s1 = stats(D1.L), s2 = stats(D2.L), net = v => fmt(+v.toFixed(6)), tot = (D, n) => fr(D.L.map(v => fmt(v, D.dec)).join(' + '), n), calc = (D, s) => demo([`${D.moy} = ${tot(D, D.L.length)}`, `= ${fr(fmt(+s.som.toFixed(6), D.dec), D.L.length)}`, `= ${net(s.moy)} ${D.unite}`]);
    c.ajouter(k, `<div class="cours-bloc"><div class="cle"><p>La <b>moyenne</b> des mesures est la meilleure estimation de la grandeur. Elle se note x̄.</p><p class="ph-formule">x̄ = ${fr('somme des mesures', 'nombre de mesures')}</p></div></div>
      ${exemple(`<p>${D1.txt}</p>${lst(D1.L, D1.dec, D1.unite)}${calc(D1, s1)}`)}`);
    c.aToi(k, [{ titre: 'Reconnais une moyenne', enonce: `<p>${D2.txt}</p>${lst(D2.L, D2.dec, D2.unite)}`, parties: [
      versCours(fq.choix('Quel calcul donne la moyenne ?', [o('m', tot(D2, D2.L.length)), o('s', D2.L.map(v => fmt(v, D2.dec)).join(' + ')), o('2', tot(D2, 2))], 'm', { indices: { s: `C'est la somme : il reste à la diviser par le nombre de mesures.`, 2: `Il y a ${D2.L.length} mesures, pas 2.` }, solution: calc(D2, s2) })),
      versCours(fq.choix('Une calculatrice affiche trois nombres pour cette série. Lequel est la moyenne ? Tu peux le trouver sans calcul.', [s2.moy, s2.som, s2.s].map((v, i) => o('mst'[i], i === 2 ? cs(v, 3) : net(v))), 'm', { indices: { s: 'La moyenne est forcément entre la plus petite et la plus grande mesure. Ici, c\'est la somme.', t: 'La moyenne est forcément entre la plus petite et la plus grande mesure.' }, solution: `<p>${net(s2.moy)} ${D2.unite} est entre ${fmt(s2.min, D2.dec)} ${D2.unite} et ${fmt(s2.max, D2.dec)} ${D2.unite}, comme toutes les mesures.</p>` })) ] }]);
    return k;
  };

  /* ---------- Écart-type ---------- */
  const ecartType = (t, P) => c => {
    const k = c.carte(t), s = q => cs(stats(etaler(P.vals, q[1])).s, 2), s2 = q => cs(stats(etaler(P.p2.vals, q[1])).s, 2), Q = P.p2;
    c.ajouter(k, `<div class="cours-bloc"><p>L'<b>écart-type</b> est l'<b>écart typique d'une mesure à la moyenne</b> de la série. Il chiffre la dispersion, dans la même unité que les mesures.</p>
        <div class="cle"><p>Petit écart-type : mesures <b>resserrées</b> autour de la moyenne.</p><p>Grand écart-type : mesures <b>étalées</b>.</p></div></div>
      ${exemple(`${deux(P)}<p>À gauche : écart-type ${s(P.a)} ${P.unite}.</p><p>À droite : écart-type ${s(P.b)} ${P.unite}. Les mesures sont plus dispersées.</p>`)}`);
    c.aToi(k, [{ titre: 'Associe', enonce: `<p>${P.txt2}</p>${deux(Q)}`, parties: [
      versCours({ type: 'grille', q: 'Quel est l\'écart-type de chaque série ?', options: [Q.a, Q.b].map((q, i) => o('ab'[i], `${s2(q)} ${Q.unite}`)).sort((x, y) => (x.label > y.label ? 1 : -1)), lignes: [Q.a, Q.b].map((q, i) => ({ id: 'ab'[i], label: q[0], bonne: 'ab'[i], indice: 'Le plus grand écart-type va avec l\'histogramme le plus large.' })), solution: '<p>Plus l\'histogramme est large, plus l\'écart-type est grand.</p>' }) ] }]);
    return k;
  };

  /* ---------- Ce que veut dire l'incertitude-type ---------- */
  const sens = (t, C1, C2) => c => {
    const k = c.carte(t), a = +(C1.x - 2 * C1.u).toFixed(6), b = +(C1.x + 2 * C1.u).toFixed(6);
    c.ajouter(k, `<div class="cours-bloc"><p>Une mesure varie : une seule valeur ne suffit pas. Accompagne-la de son <b>incertitude-type</b>, notée <b>u(x)</b>.</p>
        <div class="cle"><p>${INC.DEF_U}</p><p>Elle a la même unité que x.</p>
          <p>Petite u(x) : mesure précise. Grande u(x) : mesure peu précise.</p></div>
        <p>Représente-la par une <b>barre</b> de 2 u(x) de chaque côté de la mesure : elle va de x − 2 u(x) à x + 2 u(x).</p>
        <div class="cle"><p>La barre a environ <b>${P95} de chances</b> de contenir la vraie valeur.</p></div></div>
      ${exemple(`<p>${C1.t}</p>${demo([`2 u(${C1.n}) = 2 × ${fmt(C1.u)}`, `= ${fmt(+(2 * C1.u).toFixed(6))} ${C1.U}`, `${fmt(C1.x, C1.d)} − ${fmt(+(2 * C1.u).toFixed(6))} = ${fmt(a, C1.d)} ${C1.U}`, `${fmt(C1.x, C1.d)} + ${fmt(+(2 * C1.u).toFixed(6))} = ${fmt(b, C1.d)} ${C1.U}`])}${figBarre({ x: C1.x, u: C1.u, nom: C1.n, unite: C1.U })}`)}`);
    c.aToi(k, [
      { titre: 'Trace la barre', enonce: `<p>${C2.t}</p>`, parties: [versCours(partieBarre(C2))] },
      { titre: 'Deux groupes', enonce: `<p>Deux groupes ont mesuré la même grandeur.</p>${figBarre({ lignes: [{ x: C2.x, u: C2.u, nom: 'groupe A' }, { x: C2.x + C2.u, u: C2.u / 2, nom: 'groupe B' }], nom: C2.n, unite: C2.U })}`, parties: [
        versCours(fq.choix('Quel groupe a la mesure la plus précise ?', [o('a', 'groupe A'), o('b', 'groupe B')], 'b', { melanger: false, indices: { a: 'Une barre longue veut dire une grande incertitude-type.' }, solution: '<p>Sa barre est la plus courte : son incertitude-type est la plus petite.</p>' })) ] }]);
    return k;
  };

  /* ---------- Comparer à une valeur de référence ---------- */
  const comparer = (t, C1, C2, L) => c => {
    const k = c.carte(t), ex = (C, ti) => exemple(`<p>${C.t}</p>${figC(C)}<p>${INC.compatible(C) ? 'La valeur de référence est <b>dans</b> la barre.</p><p>La mesure est compatible avec la valeur de référence.' : 'La valeur de référence est <b>en dehors</b> de la barre.</p><p>La mesure n\'est pas compatible avec la valeur de référence.'}</p>${INC.suiteConclusion(C)}`, ti);
    c.ajouter(k, `<div class="cours-bloc"><p>La <b>valeur de référence</b> x<sub>ref</sub> vient d'une table de données, d'une étiquette ou d'un constructeur.</p>
        <div class="cle"><p><b class="cle-titre">1.</b> Place la mesure, puis la barre : <b>2 u(x) de chaque côté</b>.</p><p><b class="cle-titre">2.</b> Place la valeur de référence.</p>
          <p><b class="cle-titre">3.</b> Dans la barre : mesure <b>compatible</b> avec la valeur de référence.</p><p>En dehors de la barre : mesure <b>non compatible</b>.</p></div>
        <p>La barre a environ ${P95} de chances de contenir la vraie valeur : une valeur de référence en dehors est très peu probable si tout s'est bien passé.</p></div>
      ${ex(C1, 'Exemple : mesure compatible')}${ex(C2, 'Exemple : mesure non compatible')}`);
    c.aToi(k, L.map(C => ({ titre: C.titre, enonce: `<p>${C.t}</p>`, parties: [versCours(partieBarre(C)), versCours(partieConclure(C))] })));
    return k;
  };
  const interpreter = (t, G) => c => {
    const k = c.carte(t), ok = G.lignes.map(l => Math.abs(l.x - G.ref) <= 2 * l.u);
    c.ajouter(k, `<div class="cours-bloc"><p>Quand la valeur de référence est en dehors de la barre, cherche pourquoi :</p>
        <div class="cle"><ul class="inc-liste"><li>un appareil mal réglé, qui décale toutes les mesures ;</li><li>une erreur de manipulation ou de lecture ;</li><li>une incertitude-type estimée trop petite ;</li><li>une valeur de référence qui ne correspond pas à l'expérience (autre température, produit impur…).</li></ul></div>
        <p>Une barre <b>longue</b> contient plus facilement la valeur de référence. La mesure est compatible, mais elle n'est pas meilleure : elle est moins précise.</p></div>
      ${exemple(`<p>${G.txt}</p>${figBarre({ lignes: G.lignes, ref: G.ref, nom: G.nom, unite: G.unite, pct: false })}<p class="inc-legende">Chaque barre a environ ${P95} de chances de contenir la vraie valeur.</p>${G.lignes.map((l, i) => `<p>${INC.cap(l.nom)} : ${ok[i] ? 'compatible' : 'non compatible'}${l.com ? `, ${l.com}` : ''}.</p>`).join('')}`)}`);
    const Q = G.at;
    c.aToi(k, [{ titre: 'Trois autres groupes', enonce: `<p>${Q.txt}</p>${figBarre({ lignes: Q.lignes, ref: Q.ref, nom: Q.nom, unite: Q.unite, pct: false })}<p class="inc-legende">Chaque barre a environ ${P95} de chances de contenir la vraie valeur.</p>`, parties: [
      versCours({ type: 'grille', q: 'La mesure est-elle compatible avec la valeur de référence ?', options: [o('o', 'compatible'), o('n', 'non compatible')], lignes: Q.lignes.map((l, i) => ({ id: i, label: INC.cap(l.nom), bonne: Math.abs(l.x - Q.ref) <= 2 * l.u ? 'o' : 'n', indice: `${INC.cap(l.nom)} : le trait pointillé traverse-t-il la barre ?` })) }),
      versCours(fq.choix('Quel groupe a la mesure la plus précise ?', Q.lignes.map((l, i) => o('g' + i, l.nom)), 'g' + Q.lignes.reduce((b, l, i) => (l.u < Q.lignes[b].u ? i : b), 0), { melanger: false, indice: 'Cherche la barre la plus courte.', solution: `<p>${Q.fin}</p>` })) ] }]);
    return k;
  };
  /* ---------- La mesure varie ---------- */
  const { figPoints } = INC;
  const variabilite = t => c => {
    const k = c.carte(t), L = [120.3, 120.5, 120.4, 120.4, 120.6, 120.2, 120.4, 120.5];
    c.ajouter(k, `<div class="cours-bloc"><p>Mesure deux fois la même grandeur : tu ne trouves pas toujours la même valeur.</p>
        <div class="cle"><p>Cette <b>variabilité</b> est normale. Elle vient de l'opérateur, de l'instrument et du protocole.</p></div></div>
      ${exemple(`<p>Huit groupes mesurent la longueur de la même table avec le même mètre ruban.</p>${lst(L, 1, 'cm')}${figPoints({ lignes: [{ nom: 'un point par mesure', L }], nom: 'L', unite: 'cm', min: 120, max: 120.8, pas: .1, dec: 1 })}<p>Personne ne s'est trompé : le zéro n'est pas placé au même endroit, et la lecture change un peu.</p>`)}`);
    c.aToi(k, [{ titre: 'Un chronomètre', enonce: '<p>Dix élèves chronomètrent la chute de la même bille. Ils trouvent des durées un peu différentes.</p>', parties: [
      versCours(fq.choix('Pourquoi ?', [o('r', 'Le temps de réaction change d\'un élève à l\'autre, et d\'un essai à l\'autre.'), o('b', 'La bille tombe plus ou moins vite selon l\'élève.'), o('f', 'Un seul élève a la bonne valeur, les autres ont fait une faute.')], 'r', { colonne: true, indices: { b: 'La chute est la même : c\'est sa mesure qui change.', f: 'Même en travaillant bien, chaque mesure varie un peu.' }, solution: '<p>La grandeur ne change pas, sa mesure varie.</p>' })) ] }]);
    return k;
  };
  const resserre = t => c => {
    const k = c.carte(t), A = [49, 50, 50, 50, 50, 51, 51], B = [46, 48, 49, 50, 51, 53, 54];
    c.ajouter(k, `<div class="cours-bloc"><p>La <b>dispersion</b> dit si les mesures sont proches les unes des autres.</p><div class="cle"><p>Mesures <b>resserrées</b> : peu dispersées.</p><p>Mesures <b>étalées</b> : très dispersées.</p></div></div>
      ${exemple(`<p>Deux groupes mesurent sept fois le même volume.</p>${figPoints({ lignes: [{ nom: 'groupe A : resserrées', L: A }, { nom: 'groupe B : étalées', L: B }], nom: 'V', unite: 'mL', min: 44, max: 56, pas: 2, dec: 0 })}`)}`);
    c.aToi(k, [{ titre: 'Lis les listes', enonce: `<p>Deux groupes pèsent le même objet.</p><p><b>Groupe 1</b></p>${lst([24.9, 25.0, 25.1, 25.0, 25.0], 1, 'g')}<p><b>Groupe 2</b></p>${lst([24.6, 25.3, 24.9, 25.5, 24.7], 1, 'g')}`, parties: [
      versCours(fq.choix('Quel groupe a les mesures les plus dispersées ?', [o('1', 'groupe 1'), o('2', 'groupe 2')], '2', { melanger: false, indice: 'Compare la plus petite et la plus grande valeur de chaque liste.', solution: '<p>Groupe 1 : de 24,9 g à 25,1 g.</p><p>Groupe 2 : de 24,6 g à 25,5 g.</p>' })) ] }]);
    return k;
  };
  // TP : masse de l'eau mesurée par neuf groupes, en g, pour un volume visé de 50 mL
  const TP = [
    { nom: 'bécher', L: [47.32, 51.85, 49.10, 52.64, 48.27, 50.71, 46.58, 53.12, 49.66] },
    { nom: 'éprouvette graduée', L: [49.61, 50.32, 49.18, 50.05, 49.84, 50.47, 49.37, 49.92, 50.16] },
    { nom: 'fiole jaugée', L: [49.87, 49.95, 49.81, 49.90, 49.98, 49.85, 49.92, 49.78, 49.93] }];
  const instrument = t => c => {
    const k = c.carte(t);
    c.ajouter(k, `<div class="cours-bloc"><div class="cle"><p>L'<b>instrument</b> change la dispersion : un instrument plus précis donne des mesures plus resserrées.</p><p>Le <b>protocole</b> aussi : la façon de mesurer compte autant que l'instrument.</p></div></div>
      ${exemple(`<p>Neuf groupes d'élèves doivent mesurer <b>50 mL</b> d'eau, avec trois récipients : un bécher, une éprouvette graduée et une fiole jaugée.</p>
        <p>À chaque fois, ils pèsent l'eau obtenue sur une balance précise au centième de gramme. Comme 1 mL d'eau pèse environ 1 g, la masse montre le volume vraiment mesuré.</p>
        <div class="ph-defile"><table class="inc-tab inc-tab-tp"><thead><tr><th>Groupe</th>${TP.map(x => `<th>${INC.cap(x.nom)}<br><span>m (g)</span></th>`).join('')}</tr></thead><tbody>${TP[0].L.map((v, i) => `<tr><th>${i + 1}</th>${TP.map(x => `<td>${fmt(x.L[i], 2)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        ${figPoints({ lignes: TP, nom: 'm', unite: 'g', min: 46, max: 54, pas: 1, dec: 0, decL: 2 })}
        ${TP.map(x => `<p>${INC.cap(x.nom)} : de ${fmt(Math.min(...x.L), 2)} g à ${fmt(Math.max(...x.L), 2)} g.</p>`).join('')}
        <p>Même avec la fiole jaugée, les neuf masses ne sont pas identiques. On le voit en agrandissant l'axe :</p>
        ${figPoints({ lignes: [TP[2]], nom: 'm', unite: 'g', min: 49.75, max: 50, pas: .05, dec: 2 })}
        <p>La dispersion est grande avec le bécher, petite avec l'éprouvette, très petite avec la fiole : la fiole jaugée est la plus précise.</p>`, 'Exemple : un TP pour changer d\'instrument')}
      ${exemple(`<p>On cherche la période T d'un pendule, avec un chronomètre à main.</p><p>On mesure 10 périodes d'un coup : 14,3 s.</p>${demo([`T = ${fr('14,3', '10')}`, '= 1,43 s'])}<p>L'erreur due au temps de réaction est divisée par 10.</p>`, 'Exemple : changer de protocole')}`);
    c.aToi(k, [{ titre: 'Une feuille de papier', enonce: '<p>On veut mesurer l\'épaisseur d\'une feuille avec une règle graduée au millimètre.</p>', parties: [
      versCours(fq.choix('Quel protocole choisir ?', [o('p', 'Mesurer une pile de 100 feuilles, puis diviser par 100.'), o('u', 'Mesurer une feuille, dix fois de suite.'), o('g', 'Écraser la feuille avant de la mesurer.')], 'p', { colonne: true, indices: { u: 'Une feuille est bien plus fine qu\'une graduation : la règle ne peut pas la mesurer.', g: 'Ce serait mesurer une autre épaisseur.' }, solution: '<p>L\'erreur de lecture est partagée entre les 100 feuilles.</p>' })) ] }]);
    return k;
  };
  INC.ETAPES = Object.assign(INC.ETAPES || {}, { histogramme, dispersion, moyenne, ecartType, sens, comparer, interpreter, variabilite, resserre, instrument, deux, lst });
})();
