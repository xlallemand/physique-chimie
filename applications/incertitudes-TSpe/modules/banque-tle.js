/* ============================================================
   Questions des séries communes aux deux Terminales : spécialité (incertitudes-TSpe/) et STI2D (incertitudes-TSTI2D/).
   Chaque fonction renvoie une question { theme, enonce, figure, parties } ; les situations viennent de la page (D, L, P)
   ou des fichiers de données de l'application (INC.SERIES_A, INC.TYPE_B).
   À charger après inc.js, situations.js, calculatrices.js, variantes.js, questions.js et les données de l'application.
     INC.QT.module1(D)   les 10 questions du module 1 ;
                         D = { vocabulaire: [{ t, v: [référence, mesure, u] }], relative: [{ g, x, u, U }], resultats: [[nom, x, u, unité]] }
     INC.QT.module2(D)   les 10 questions du module 2 ;
                         D = { sigma: { q ('d'une masse'), g ('m̄'), U }, des (nom au pluriel), uDes (unité), six ('de période') }
     INC.QT.typeAB(L), quelle(), fournie(), graduation2()   évaluation de type B (module 3)
     INC.QT.relancer()                                      partie de question : relancer une simulation
     INC.QT.barres(P), ameliorer(P)                         sources d'erreur ; P = { t, l: [[source, %]], bon, faux }
   ============================================================ */
(function () {
  'use strict';
  const INC = window.INC;
  const { o, fq, fr, rac, demo, fmt, cs, hasard, melanger, entre, proche, XREF, XEXP, SIG, GL, figGauss, figIntervalle, figSources, ecrireU, ecrireX, decimales, tirerSerie, ecrireSerie, partiesSerie } = INC;

  /* ---------- Module 1 : vocabulaire, écriture d'un résultat ---------- */
  function vocabulaire(L) {
    const S = hasard(L);
    const B = ['ref', 'exp', 'u'], I = { ref: 'Cette valeur vient d\'une table ou d\'une étiquette : elle n\'a pas été mesurée ici.', exp: 'Cette valeur est le résultat de l\'expérience.', u: 'Cette valeur chiffre la dispersion : elle est petite devant la mesure.' };
    return { theme: 'Vocabulaire', enonce: `<p>${S.t}</p>`, parties: [{ type: 'grille', q: 'Que représente chaque valeur ?', options: [o('ref', XREF), o('exp', XEXP), o('u', 'u(x)')], lignes: melanger(S.v.map((v, i) => ({ id: i, label: v, bonne: B[i], indice: I[B[i]] }))), solution: `<p>${XREF} : ${S.v[0]} ; ${XEXP} : ${S.v[1]} ; u(x) : ${S.v[2]}.</p>` }] };
  }
  function definition() {
    return { theme: 'Incertitude-type', parties: [hasard([
      fq.choix('L\'incertitude-type u(x) estime :', [o('v', 'la variabilité (dispersion) de la mesure'), o('e', 'l\'écart entre la mesure et la valeur de référence'), o('f', 'le nombre d\'erreurs de l\'expérimentateur')], 'v', { indices: { e: `Cet écart est |${XEXP} − ${XREF}|. u(x) existe même sans valeur de référence.`, f: 'L\'incertitude-type existe même quand la mesure est bien faite.' }, solution: `<p>${INC.DEF_U}</p>` }),
      fq.choix('Quelle est l\'unité de l\'incertitude-type sur une masse exprimée en grammes ?', [o('g', 'le gramme'), o('p', 'le pourcentage'), o('r', 'aucune unité')], 'g', { indices: { p: 'C\'est l\'incertitude <b>relative</b> qui s\'exprime en %.', r: 'C\'est l\'incertitude <b>relative</b> qui n\'a pas d\'unité.' }, solution: '<p>u(m) a la même unité que m.</p>' })])] };
  }
  function relative(L) {
    const S = hasard(L), r = S.u / S.x * 100;
    return { theme: 'Incertitude relative', enonce: `<p>${S.g} = ${fmt(S.x)} ${S.U} et u(${S.g}) = ${fmt(S.u)} ${S.U}.</p>`, parties: [fq.nombre('Calcule l\'incertitude relative, en %.', `${fr(`u(${S.g})`, S.g)} =`, r, '%', { signe: false, calc: true, rel: .06, affiche: cs(r, 2),
      diag: v => (proche(v, r / 100, .06) ? 'Multiplie par 100 pour l\'exprimer en %.' : proche(v, S.x / S.u, .05) || proche(v, S.x / S.u * 100, .05) ? 'Tu as inversé la fraction : u est au numérateur.' : ''),
      solution: demo([`${fr(`u(${S.g})`, S.g)} = ${fr(fmt(S.u), fmt(S.x))}`, `= ${cs(r / 100, 2)}`, `= ${cs(r, 2)} %`]) })] };
  }
  function comparer() {
    const L = hasard([[['m = 2,50 g ; u(m) = 0,05 g', 2], ['V = 50,0 mL ; u(V) = 0,5 mL', 1], ['T = 20 °C ; u(T) = 1 °C', 5]], [['d = 4,0 m ; u(d) = 0,1 m', 2.5], ['Δt = 12,0 s ; u(Δt) = 0,6 s', 5], ['F = 2,00 N ; u(F) = 0,02 N', 1]]]);
    const bon = L.reduce((a, b) => (b[1] < a[1] ? b : a));
    return { theme: 'Mesure la moins dispersée', parties: [fq.choix('Laquelle de ces mesures est la moins dispersée, en valeur relative ?', L.map((l, i) => o('x' + i, l[0])), 'x' + L.indexOf(bon), { colonne: true, indice: 'Calcule u(x) ÷ x pour chaque mesure, puis cherche la plus petite incertitude <b>relative</b>, pas la plus petite incertitude-type.',
      solution: `${L.map(l => `<p>${l[0]} : ${fmt(l[1])} %</p>`).join('')}` })] };
  }
  function intervalle() {
    const S = hasard([{ g: 'V', x: 18.2, u: .3, U: 'mL', min: 17.2, max: 19.2, pas: .1, d: 1 }, { g: 'm', x: 5.18, u: .04, U: 'g', min: 5.06, max: 5.3, pas: .02, d: 2 }, { g: 'L', x: 143, u: 2, U: 'mm', min: 136, max: 150, pas: 1, d: 0 }]);
    return { theme: 'Intervalle', enonce: `<p>${S.g} = ${fmt(S.x)} ${S.U} et u(${S.g}) = ${fmt(S.u)} ${S.U}.</p>`, parties: [{ type: 'gabarit', q: `Entre quelles valeurs ${S.g} a-t-elle environ 68 % de chances de se trouver ?`.replace('V a-t-elle', 'V a-t-il'), morceaux: ['entre', { v: +(S.x - S.u).toFixed(3), tol: 1e-6, aria: 'borne inférieure' }, `${S.U} et`, { v: +(S.x + S.u).toFixed(3), tol: 1e-6, aria: 'borne supérieure' }, S.U],
      diag: v => (Math.abs(v[0] - S.x + 2 * S.u) < 1e-6 ? '68 % correspond à <b>une</b> incertitude-type de chaque côté. Avec 2 u, c\'est 95 %.' : Math.abs(v[0] - S.x + S.u / 2) < 1e-6 ? 'Enlève u entière d\'un côté, ajoute u entière de l\'autre.' : 'Enlève u, puis ajoute u.'),
      solution: demo([`${fmt(S.x)} − ${fmt(S.u)} = ${fmt(S.x - S.u)} ${S.U}`, `${fmt(S.x)} + ${fmt(S.u)} = ${fmt(S.x + S.u)} ${S.U}`]) + figIntervalle({ x: S.x, u: S.u, nom: S.g, unite: S.U, min: S.min, max: S.max, pas: S.pas, dec: S.d }) }] };
  }
  function normale() {
    const k = hasard([1, 2]);
    return { theme: 'Loi normale', figure: z => { z.innerHTML = figGauss({ nb: k, muet: true }); }, parties: [fq.choix(`Quelle proportion des mesures se trouve entre ${XREF} − ${k > 1 ? '2 ' : ''}u(x) et ${XREF} + ${k > 1 ? '2 ' : ''}u(x) ?`, [o('50', '50 %'), o('68', '68 %'), o('95', '95 %'), o('100', '100 %')], k > 1 ? '95' : '68', { melanger: false,
      indices: { 50: 'La moitié des mesures est de chaque côté du centre, ce n\'est pas la question.', 68: '68 % correspond à une seule incertitude-type de chaque côté.', 95: '95 % correspond à deux incertitudes-types de chaque côté.', 100: 'La courbe de Gauss ne s\'arrête jamais tout à fait : on n\'atteint pas 100 %.' }, solution: '<p>68 % à moins d\'une incertitude-type du centre, 95 % à moins de deux.</p>' })] };
  }
  function module1(D) {
    const R = melanger(D.resultats), Q = INC.QC;
    return [vocabulaire(D.vocabulaire), definition(), relative(D.relative), comparer(), intervalle(), normale(), Q.arrondirU(), Q.ecrire(R[0]), Q.ecrire(R[1]), Q.erreur(R[2])];
  }

  /* ---------- Module 2 : type A ---------- */
  function verifierN() {
    const n = entre(7, 10), k = hasard([1, 3, 5]);
    return { theme: 'Vérifier n', enonce: `<p>Tu as fait ${n} mesures. Ta calculatrice affiche n = ${n + k}.</p>`, parties: [fq.choix('Que s\'est-il passé ?', [o('v', 'Une ancienne série n\'a pas été effacée en entier.'), o('o', 'Une mesure a été oubliée.'), o('r', 'Rien : n n\'est pas le nombre de mesures.')], 'v', { colonne: true, indices: { o: 'Avec une mesure oubliée, n serait trop petit.', r: 'n est bien le nombre de valeurs prises en compte.' }, solution: `<p>Il y a ${k} valeur${k > 1 ? 's' : ''} de trop : efface la liste et recommence.</p>` })] };
  }
  let C, S;   // situation et série communes aux questions 4 à 7
  function deLaSerie(k) {
    const p = k < 3 ? partiesSerie(S.st, { unite: C.unite, nom: C.gr, moy: C.moy, dec: C.dec })[k] : { type: 'resultat', q: 'Écris le résultat.', nom: C.gr, x: S.st.moy, u: S.st.u, unite: C.unite, solution: `<p class="inc-res">${INC.resultat(C.gr, S.st.moy, S.st.u, C.unite)}</p>` };
    const rappel = [`${C.moy} = ${cs(S.st.moy, 6)} ${C.unite}`, `${SIG} = ${cs(S.st.s, 4)} ${C.unite}`, `u(${C.moy}) = ${cs(S.st.u, 4)} ${C.unite}`];
    if (k === 1) p.q = `Même série : ${p.q.charAt(0).toLowerCase()}${p.q.slice(1)}`;
    return { theme: ['Moyenne', 'Écart-type', 'Incertitude-type de la moyenne', 'Écrire le résultat'][k], enonce: k < 2 ? `<p>${C.txt(S.L.length)}</p>${ecrireSerie(S.L, C.dec)}<p class="er-petit">Valeurs en ${C.unite}, n = ${S.L.length}.</p>` : `<p>Pour les ${S.L.length} mesures précédentes :</p>${demo(k === 2 ? [rappel[1], `n = ${S.L.length}`] : [rappel[0], rappel[2]])}`, parties: [p] };
  }
  function depuisSigma(D) {
    const n = hasard([4, 9, 12, 16, 25]), s = hasard([.24, .036, 1.8, .52]), u = s / Math.sqrt(n);
    return { theme: 'Calculer u', enonce: `<p>${n} mesures ${D.q} donnent ${SIG} = ${fmt(s)} ${D.U}.</p>`, parties: [fq.nombre('Calcule l\'incertitude-type de la moyenne, avec 2 chiffres significatifs.', `u(${D.g}) =`, u, D.U, { signe: false, calc: true, tol: Math.pow(10, -INC.decimales(u)) * .51, affiche: INC.ecrireU(u),
      diag: v => (proche(v, s / n, .03) ? `Tu as divisé par n : il faut diviser par √${n}.` : proche(v, s * Math.sqrt(n), .03) ? 'Il faut diviser par √n, pas multiplier.' : proche(v, s, .01) ? 'C\'est l\'incertitude-type d\'une seule mesure : divise-la par √n.' : proche(v, s / Math.sqrt(n - 1), .02) ? 'Divise par √n : le n − 1 est déjà dans l\'écart-type.' : ''),
      solution: demo([`u(${D.g}) = ${fr(SIG, rac('n'))}`, `= ${fr(fmt(s), rac(n))}`, `= ${INC.ecrireU(u)} ${D.U}`]) })] };
  }
  function nombre() {
    const k = hasard([[4, 2], [9, 3], [100, 10]]);
    return { theme: 'Nombre de mesures', parties: [fq.choix(`On fait ${k[0]} fois plus de mesures, avec la même dispersion. L'incertitude-type de la moyenne est :`, [o('r', `divisée par ${k[1]}`), o('n', `divisée par ${k[0]}`), o('m', 'inchangée'), o('p', `multipliée par ${k[1]}`)], 'r', { indices: { n: 'On divise par √n, pas par n.', m: 'C\'est l\'incertitude-type d\'une seule mesure qui ne change pas. Pour la moyenne, divise par √n.', p: 'Plus de mesures : la moyenne est plus précise.' }, solution: demo([`${rac(k[0])} = ${k[1]}`, `> u(x̄) est divisée par ${k[1]}.`]) })] };
  }
  function bizarre(D) {
    const Q = hasard([
      { t: `Tu traites 8 ${D.des} proches de 12,4 ${D.uDes}. La calculatrice affiche x̄ = 165,2.`, b: 'v', i: 'La moyenne de valeurs proches de 12,4 doit être proche de 12,4.' },
      { t: 'Tu lis s = 0,0010 alors que tes 5 pesées vont de 22,79 g à 22,87 g.', b: 'c', i: 'L\'écart-type devrait être de quelques centièmes : 0,032. Son carré vaut 0,0010.' },
      { t: `Tu fais 6 mesures ${D.six}. La calculatrice affiche n = 5.`, b: 'o', i: 'n compte les valeurs présentes dans la liste.' }]);
    return { theme: 'Résultat bizarre', enonce: `<p>${Q.t}</p>`, parties: [fq.choix('Quelle est la cause la plus probable ?', [o('v', 'Une valeur a été tapée sans son séparateur décimal.'), o('c', 'La variance a été lue à la place de l\'écart-type.'), o('o', 'Une valeur a été oubliée.'), o('d', 'La calculatrice est en radians.')], Q.b, { colonne: true, indices: { d: 'Degrés ou radians : aucun effet sur les statistiques.' }, indice: Q.i, solution: `<p>${Q.i}</p>` })] };
  }
  function module2(D) {
    C = hasard(INC.SERIES_A); S = tirerSerie(C, entre(6, 9));
    return [INC.VAR.dispersion(), INC.QC.lireEcran(tirerSerie(INC.SERIES_A[1], 6).st, true), verifierN(), deLaSerie(0), deLaSerie(1), deLaSerie(2), deLaSerie(3), depuisSigma(D.sigma), nombre(), bizarre(D)];
  }

  /* ---------- Module 3 : type B ---------- */
  function typeAB(L) {
    return { theme: 'Type A ou type B', parties: [{ type: 'grille', q: 'Quel type d\'évaluation de l\'incertitude-type faut-il faire ?', options: [o('a', 'type A'), o('b', 'type B')], lignes: melanger(L).slice(0, 3), solution: '<p>Type A : une série de mesures de la même grandeur, traitée par statistiques. Type B : une seule mesure.</p>' }] };
  }
  function quelle() {
    const S = hasard(INC.TYPE_B.filter(a => !a.fournie));
    return { theme: 'Choisir la formule', enonce: `<p>On fait une seule mesure avec ${S.nom}. L'énoncé ne donne aucune formule d'incertitude.</p>`, parties: [fq.choix(`Que vaut u(${S.gr}) ?`, [o('3', fr('graduation', rac('3'))), o('6', fr('graduation', rac('6'))), o('n', fr('σ<sub>n−1</sub>', rac('n'))), o('2', fr('graduation', '2'))], '3', { indices: { 6: 'Cette formule (règle, deux lectures) serait fournie par l\'énoncé. Celle à connaître est avec √3.', n: 'C\'est le type A : il faudrait une série de mesures.', 2: 'La formule à connaître est avec √3.' }, solution: `<p>u(${S.gr}) = ${fr('graduation', rac('3'))}, la seule formule à connaître.</p>` })] };
  }
  const diagB = S => v => {
    const h = INC.lire(S.h);
    return proche(v, h, .01) ? 'Tu as oublié de diviser par la racine.' : S.b === 12 && proche(v, h / Math.sqrt(3), .02) ? 'Tu as oublié le 2 du dénominateur.' : S.b === 12 && proche(v, h / 2 * Math.sqrt(3), .02) ? 'Mets le dénominateur entre parenthèses.'
      : S.b === 3 && proche(v, h / 3, .02) ? 'Divise par √3, pas par 3.' : S.b === 6 && proche(v, h / 6, .02) ? 'Divise par √6, pas par 6.' : S.b === 6 && proche(v, h / Math.sqrt(3), .02) ? 'La formule fournie est avec √6.' : '';
  };
  const calcB = S => [`u(${S.gr}) = ${fr(S.h, S.bh || rac(S.b))}`, `= ${ecrireU(S.u)} ${S.unite}`];
  const partieU = S => fq.nombre(`Calcule u(${S.gr}), avec 2 chiffres significatifs.`, `u(${S.gr}) =`, S.u, S.unite, { signe: false, calc: true, tol: Math.pow(10, -decimales(S.u)) * .6, affiche: ecrireU(S.u), diag: diagB(S), solution: demo(calcB(S)) });
  function fournie() {
    const S = hasard(INC.TYPE_B.filter(a => a.fournie));
    return { theme: 'Formule fournie', enonce: `<p>On utilise ${S.nom} : ${S.donnee}.</p><p>Formule fournie : u(${S.gr}) = ${S.formule}</p>`, parties: [partieU(S)] };
  }
  function graduation2() {
    const S = hasard(INC.TYPE_B.filter(a => !a.fournie));
    return { theme: 'Écrire le résultat', enonce: `<p>Avec ${S.nom}, on lit ${S.gr} = ${fmt(S.x)} ${S.unite}. Aucune formule n'est fournie.</p>`, parties: [{ type: 'resultat', q: `Calcule u(${S.gr}), puis écris le résultat.`, nom: S.gr, x: S.x, u: S.u, unite: S.unite, solution: demo(calcB(S).concat([`> Même dernière décimale :`, `${S.gr} = ${ecrireX(S.x, S.u)} ${S.unite}`])) }] };
  }
  // simulation de Monte-Carlo ou outil numérique : ce qui change quand on la relance
  const relancer = () => fq.choix('Tu relances la même simulation. Que constates-tu ?', [o('p', 'Des résultats très légèrement différents'), o('i', 'Exactement les mêmes chiffres'), o('d', 'Des résultats sans rapport')], 'p', { colonne: true, indices: { i: 'Les tirages sont faits au hasard : les derniers chiffres changent.', d: 'Avec un très grand nombre de tirages, la moyenne et l\'écart-type changent très peu.' }, solution: '<p>Les tirages changent, mais ils sont si nombreux que la moyenne et l\'écart-type varient très peu.</p>' });

  /* ---------- Sources d'erreur ---------- */
  function barres(P) {
    const b = P.l.reduce((a, c) => (c[1] > a[1] ? c : a));
    return { theme: 'Poids des sources', enonce: `<p>${P.t}. Incertitude relative de chaque source :</p>`, figure: z => { z.innerHTML = figSources({ liste: P.l.map(x => ({ nom: x[0], r: x[1] })) }); }, parties: [fq.choix('Sur quoi agir en priorité ?', P.l.map((x, i) => o('s' + i, x[0])), 's' + P.l.indexOf(b), { colonne: true, melanger: false, indice: 'La barre la plus longue pèse le plus.', solution: `<p>${b[0]} : ${fmt(b[1])} %, la plus grande incertitude relative.</p>` })] };
  }
  function ameliorer(P) {
    return { theme: 'Améliorer le protocole', enonce: `<p>${P.t}.</p>${P.l.map(x => `<p>${x[0]} : ${fmt(x[1])} %</p>`).join('')}`, parties: [fq.choix('Quelle proposition améliore le plus la mesure ?', [o('b', P.bon), o('f1', P.faux[0]), o('f2', P.faux[1])], 'b', { colonne: true, indice: 'Agis sur la source qui a la plus grande incertitude relative.', solution: `<p>${P.bon}</p>` })] };
  }

  INC.QT = { module1, module2, typeAB, quelle, fournie, graduation2, relancer, barres, ameliorer };
})();
