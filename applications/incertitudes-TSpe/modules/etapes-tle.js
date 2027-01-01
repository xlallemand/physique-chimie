/* ============================================================
   Étapes de cours communes aux deux Terminales : spécialité (incertitudes-TSpe/) et STI2D (incertitudes-TSTI2D/).
   Chaque fonction INC.ETAPES.nom(titre, …données) renvoie une étape (c) => carte ; les exemples propres à chaque
   application sont donnés par la page.
   À charger après inc.js, figures.js, situations.js, calculatrices.js, assets/cours.js, glisser.js et lecture.js.
     Module 1
     vocabulaire(t, P)        P = { ref (d'où vient la valeur de référence), at (À toi) }
                              at = { titre, enonce, U, d (décimales), r, x, u, srcR, srcX (d'où vient chaque valeur), sol }
     loiNormale(t)            68 % des mesures à moins d'une incertitude-type
     retenirVocabulaire()
     Module 2
     statistiques(t)          moyenne et écart-type, à reconnaître sur un écran de calculatrice
     retenirTypeA()
     Module 3, cours a
     formuleFournie(t, P)     P = { ex: [titre, html], at: { titre, enonce, gr, x, a (tolérance), unite } }
     graduation(t, P)         P = { titre, enonce, gr, x, g (graduation), unite } : dernier « À toi »
     retenirTypeB()
   L'évaluation de type A (evaluer) et l'écriture d'un résultat (ecrire) sont dans lecture.js.
   ============================================================ */
(function () {
  'use strict';
  const INC = window.INC, { exemple } = window.COURS, E = INC.ETAPES;
  const { o, fr, rac, demo, versCours, fmt, cs, proche, XREF, XEXP, SIG, NKG, stats, ecrireSerie, ecrireU, resultat, figGauss, figIntervalle, figDispersion, figRegle } = INC;
  const res = (gr, x, u, U) => `<p class="inc-res">${resultat(gr, x, u, U)}</p>`, R3 = Math.sqrt(3);

  /* ============================================================
     MODULE 1
     ============================================================ */
  const vocabulaire = (t, P) => c => {
    const k = c.carte(t), A = P.at, n = v => `${fmt(v, A.d)} ${A.U}`, e = Math.abs(A.x - A.r), rel = A.u / A.x * 100;
    c.ajouter(k, `<div class="cours-bloc">
        <div class="cle"><p><b class="cle-titre">x</b> : la grandeur physique mesurée (une masse m, un volume V…).</p>
          <p><b class="cle-titre">${XEXP}</b> : la <b>valeur mesurée</b> pendant l'expérience.</p>
          <p><b class="cle-titre">${XREF}</b> : la <b>valeur de référence</b> (${P.ref}).</p>
          <p><b class="cle-titre">u(x)</b> : l'<b>incertitude-type</b>, avec la même unité que x. ${INC.DEF_U}</p>
          <p><b class="cle-titre">${fr('u(x)', 'x')}</b> : l'<b>incertitude relative</b>, sans unité, souvent en %. Plus elle est faible, moins la mesure est dispersée.</p></div>
        ${figDispersion()}
      </div>
      ${exemple(`<p>Un groupe mesure l'intensité de pesanteur : 9,6 ${NKG}, avec une incertitude-type de 0,2 ${NKG}. Les tables donnent 9,81 ${NKG}.</p>
        ${demo([`g<sub>exp</sub> = 9,6 ${NKG}`, `g<sub>ref</sub> = 9,81 ${NKG}`, `u(g) = 0,2 ${NKG}`, '> Incertitude relative :', `${fr('u(g)', 'g')} = ${fr('0,2', '9,6')}`, '= 0,021', '= 2,1 %'])}`)}`);
    c.aToi(k, [{ titre: A.titre, enonce: `<p>${A.enonce}</p>`, parties: [
      versCours({ type: 'grille', q: 'Que représente chaque valeur ?', options: [o('ref', XREF), o('exp', XEXP), o('u', 'u(x)')],
        lignes: [
          { id: 1, label: n(A.r), bonne: 'ref', indices: { exp: `${n(A.r)} : ${A.srcR}. Ce n'est pas une mesure du groupe.`, u: 'L\'incertitude-type est petite devant la valeur.' } },
          { id: 2, label: n(A.x), bonne: 'exp', indices: { ref: `${n(A.x)} : ${A.srcX}.`, u: 'L\'incertitude-type est petite devant la valeur.' } },
          { id: 3, label: n(A.u), bonne: 'u', indices: { ref: `Valeur de référence : ${A.srcR}.`, exp: `Valeur mesurée : ${A.srcX}.` } }],
        solution: A.sol }),
      versCours({ type: 'nombre', q: 'Calcule l\'incertitude relative, en %.', label: `${fr('u(x)', 'x')} =`, valeur: rel, unite: '%', signe: false, calc: true, rel: .03, affiche: cs(rel, 2),
        diag: v => (proche(v, rel / 100, .03) ? 'C\'est la valeur sans unité : multiplie par 100 pour l\'avoir en %.' : proche(v, A.x / A.u, .03) || proche(v, A.x / A.u * 100, .03) ? 'Tu as inversé : l\'incertitude-type est au numérateur.'
          : proche(v, A.u / A.r * 100, .012) ? `Divise par la valeur mesurée (${fmt(A.x, A.d)}), pas par la valeur de référence.` : proche(v, e / A.r * 100, .03) || proche(v, e / A.x * 100, .03) ? 'C\'est l\'écart à la valeur de référence, pas l\'incertitude relative.' : ''),
        solution: demo([`${fr('u(x)', 'x')} = ${fr(fmt(A.u, A.d), fmt(A.x, A.d))}`, `= ${cs(rel / 100, 2)}`, `= ${cs(rel, 2)} %`]) }) ] }]);
    return k;
  };

  const loiNormale = t => c => {
    const k = c.carte(t);
    c.ajouter(k, `<div class="cours-bloc">
        <p>Répète une mesure un très grand nombre de fois : les valeurs se répartissent selon une <b>loi normale</b> (courbe de Gauss), beaucoup près du centre, peu loin.</p>
        ${figGauss({ nb: 1 })}
        <div class="cle"><p>Une mesure a environ <b>68 % de chances</b> de tomber entre ${XREF} − u(x) et ${XREF} + u(x).</p>
          <p>95 % à moins de 2 u(x) ; 99,7 % à moins de 3 u(x).</p></div>
        <p>La moyenne donne le centre de la courbe ; l'écart-type σ donne sa largeur. Pour une mesure, cette largeur s'appelle l'incertitude-type.</p>
      </div>
      ${exemple(`<p>On mesure m = 22,83 g avec u(m) = 0,02 g.</p>
        ${demo(['m − u(m) = 22,83 − 0,02', '= 22,81 g', 'm + u(m) = 22,83 + 0,02', '= 22,85 g', '> La masse a environ 68 % de chances d\'être entre 22,81 g et 22,85 g.'])}
        ${figIntervalle({ x: 22.83, u: .02, nom: 'm', unite: 'g', min: 22.77, max: 22.89, pas: .01, dec: 2 })}`)}`);
    c.aToi(k, [{ titre: 'Un volume', enonce: '<p>On mesure V = 24,6 mL avec u(V) = 0,3 mL.</p>', parties: [
      versCours({ type: 'gabarit', q: 'Entre quelles valeurs le volume a-t-il environ 68 % de chances de se trouver ?', morceaux: ['entre', { v: 24.3, tol: .001, aria: 'borne inférieure' }, 'mL et', { v: 24.9, tol: .001, aria: 'borne supérieure' }, 'mL'],
        diag: v => (Math.abs(v[0] - 24) < .01 && Math.abs(v[1] - 25.2) < .01 ? 'Là, tu as pris 2 u(V) : c\'est l\'intervalle à 95 %.' : 'Enlève u(V), puis ajoute u(V).'),
        solution: demo(['24,6 − 0,3 = 24,3 mL', '24,6 + 0,3 = 24,9 mL']) }),
      versCours({ type: 'choix', q: 'Un autre groupe annonce u(V) = 0,1 mL. Que peut-on dire de sa mesure ?', colonne: true, options: [o('p', 'elle est moins dispersée'), o('j', 'elle est forcément plus proche de la valeur de référence'), o('g', 'elle est plus dispersée')], bonne: 'p',
        indices: { j: 'Une petite incertitude-type indique des mesures resserrées. Elles peuvent être toutes décalées, avec un appareil mal étalonné.', g: 'C\'est le contraire : u(V) mesure l\'étalement.' }, solution: '<p>Plus u(V) est petite, plus les mesures sont resserrées.</p>' }) ] }]);
    return k;
  };

  const retenirVocabulaire = () => E.retenir([
    `<p>${XEXP} : valeur mesurée. ${XREF} : valeur de référence.</p><p>u(x) : incertitude-type, même unité que x. ${INC.DEF_U}</p>`,
    `<p>${fr('u(x)', 'x')} : incertitude relative. Plus elle est faible, moins la mesure est dispersée.</p>`,
    '<p>Environ 68 % des mesures sont à moins d\'une incertitude-type du centre.</p>',
    '<p>u(x) avec 2 chiffres significatifs, x avec la même dernière décimale :</p><p class="inc-res">m = 0,5400 g avec l\'incertitude-type u(m) = 0,0028 g</p>',
    '<p>Le signe ± annonce une tolérance (ou précision), jamais u(x).</p>',
  ], [['module_1_questions.html', 'Questions du module 1 →'], ['module_2_cours.html', 'Évaluation de type A'], ['fiche_1.html', 'Fiche récapitulative']]);

  /* ============================================================
     MODULE 2
     ============================================================ */
  const statistiques = t => c => {
    const k = c.carte(t), ST = stats(INC.SERIE_EX);
    c.ajouter(k, `<div class="cours-bloc">
        <p>Mesure n fois la même grandeur x : tu obtiens x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>.</p>
        <div class="cle"><p><b class="cle-titre">Moyenne</b> : la meilleure estimation de x. Elle se note x̄, ou x<sub>moy</sub>.</p>
          <p class="ph-formule">x̄ = ${fr('1', 'n')} Σ x<sub>i</sub></p>
          <p><b class="cle-titre">Écart-type</b> ${SIG} : l'écart typique d'une mesure à la moyenne. Il chiffre la dispersion des mesures.</p>
          <p class="ph-formule">${SIG} = ${rac(`${fr('1', 'n − 1')} Σ (x<sub>i</sub> − x̄)<sup>2</sup>`)}</p></div>
        <p>La moyenne et l'écart-type peuvent se calculer à la main mais il est beaucoup plus pratique d'utiliser une calculatrice (qui donne également d'autres nombres).</p>
        <div class="cle"><p><b class="cle-titre">Attention : deux écarts-types s'affichent.</b> Pour des mesures, prends celui qui divise par n − 1. Selon la calculatrice il s'appelle <b>s</b>, <b>sx</b> ou <b>Sx</b>. C'est toujours <b>le plus grand des deux</b> ; l'autre se note σ ou σx.</p></div>
      </div>
      ${exemple(`<p>On pèse cinq fois le même objet :</p>${ecrireSerie(ST.L, 2).replace('</p>', ' (en g)</p>')}
        <p>La calculatrice affiche :</p><div class="inc-cal inc-lire-e">${INC.ecranResultats('ti83', ST, true).html}</div>
        <p>Moyenne : m̄ = ${fmt(ST.moy, 3)} g</p><p>Écart-type : ${SIG} = ${cs(ST.s, 4)} g</p>`)}`);
    c.aToi(k, INC.SERIES_LIRE.map((S, i) => ({ titre: ['Lis un premier écran', 'Lis un autre écran'][i], enonce: `<p>${S.txt}</p>`, parties: [versCours(INC.lireEcran(['numworks', 'fx92c'][i], S.st))] })).concat([
      { titre: 'Le bon écart-type', parties: [versCours({ type: 'choix', q: `Une calculatrice affiche s = 0,084 et σ = 0,077. Quel est l'écart-type ${SIG} ?`, options: [o('s', '0,084'), o('g', '0,077'), o('m', '0,0805')], bonne: 's',
        indices: { g: 'σ divise par n. Il faut celui qui divise par n − 1, un peu plus grand.', m: 'Ne fais pas la moyenne des deux : prends s.' }, solution: '<p>Prends s, le plus grand des deux.</p>' })] }]));
    return k;
  };

  const retenirTypeA = () => E.retenir([
    `<p>Type A : une série de mesures. La calculatrice donne la moyenne x̄ et l'écart-type ${SIG} (noté s, sx ou Sx : le plus grand des deux).</p><p>L'écart-type est l'écart typique d'une mesure à la moyenne.</p>`,
    `<p>Incertitude-type d'<b>une mesure</b> :</p><p class="ph-formule">u(x) = ${SIG}</p><p>Incertitude-type de la <b>moyenne</b> de n mesures :</p><p class="ph-formule">u(x̄) = ${fr(SIG, rac('n'))}</p>`,
    '<p>Vérifie toujours <b>n</b> sur la calculatrice : c\'est le nombre de mesures.</p>',
  ], [['module_2_questions.html', 'Questions du module 2'], ['fiche_2.html', 'Fiche récapitulative']], INC.infographie({ fait: 'Tu sais reconnaître la moyenne et le bon écart-type sur un écran.', cartes: [
    { href: 'module_2_calculatrice.html', image: 'calculatrice', titre: 'Ma calculatrice', liste: ['taper une série de mesures', 'lire la moyenne et l\'écart-type', 'calculer l\'incertitude-type'] },
    { href: '../../repeter-mesure/index.html', image: 'histogramme', titre: 'Répéter une mesure', liste: ['voir la courbe en cloche apparaître', 'réduire l\'incertitude-type de la moyenne'] }] }));

  /* ============================================================
     MODULE 3, COURS A : TYPE B
     ============================================================ */
  // erreurs habituelles sur « h divisé par une racine »
  const diagU = (h, b) => v => (proche(v, h, .01) ? `Tu as oublié de diviser par √${b}.` : proche(v, h / b, .02) ? `Il faut diviser par la racine carrée de ${b}, pas par ${b}.` : proche(v, h * Math.sqrt(b), .02) ? 'Il faut diviser, pas multiplier.' : proche(v, h / 2 / Math.sqrt(b), .02) ? 'Pas de division par 2 dans cette formule.' : '');

  const formuleFournie = (t, P) => c => {
    const k = c.carte(t), A = P.at, u = A.a / R3;
    c.ajouter(k, `<div class="cours-bloc">
        <div class="cle"><p><b class="cle-titre">Type B.</b> L'énoncé fournit la formule de u(x) et les caractéristiques de l'appareil : remplace, puis calcule.</p></div>
        <div class="ph-defile"><table class="inc-tab"><thead><tr><th>Appareil</th><th>Formule fournie</th></tr></thead><tbody>
          <tr><td>Verrerie jaugée, ou appareil avec une notice : <b>tolérance</b> Δ, aussi appelée <b>précision</b></td><td>u(x) = ${fr('Δ', rac('3'))}</td></tr>
          <tr><td>Règle (deux lectures)</td><td>u(L) = ${fr('graduation', rac('6'))}</td></tr>
          <tr><td>Balance, plus petite valeur affichée d</td><td>u(m) = ${fr('d', `2 × ${rac('3')}`)}</td></tr></tbody></table></div>
        <p>N'apprends pas ces formules : l'énoncé les fournit.</p>
        <div class="cle"><p><b class="cle-titre">Le signe ±</b> annonce la tolérance (ou précision) Δ, marquée sur l'appareil ou dans sa notice.</p><p>« 10 mL ± 0,04 mL » : Δ = 0,04 mL. Ce n'est pas encore u(V).</p></div>
      </div>
      ${exemple(`<p>Longueur mesurée avec une règle graduée au millimètre :</p>${figRegle({ L: 6.4 })}
        ${demo(['L = 64 mm', `u(L) = ${fr('1', rac('6'))}`, '= 0,41 mm', '> Même dernière décimale (2 décimales) :'])}${res('L', 64, 1 / Math.sqrt(6), 'mm')}`, 'Exemple : une règle')}
      ${exemple(P.ex[1], P.ex[0])}`);
    c.aToi(k, [
      { titre: A.titre, enonce: `<p>${A.enonce} Formule fournie : u(${A.gr}) = ${fr('Δ', rac('3'))}.</p>`, parties: [
        versCours({ type: 'nombre', q: `Calcule u(${A.gr}).`, label: `u(${A.gr}) =`, valeur: u, unite: A.unite, signe: false, calc: true, rel: .02, affiche: ecrireU(u), diag: diagU(A.a, 3), solution: demo([`u(${A.gr}) = ${fr(fmt(A.a), rac('3'))}`, `= ${ecrireU(u)} ${A.unite}`]) }),
        versCours({ type: 'resultat', q: 'Écris le résultat.', nom: A.gr, x: A.x, u, unite: A.unite, solution: res(A.gr, A.x, u, A.unite) }) ] },
      { titre: 'Une balance', enonce: `<p>Une balance affiche m = 2,25 g. Sa plus petite valeur affichée est d = 0,01 g. Formule fournie : u(m) = ${fr('d', `2 × ${rac('3')}`)}.</p>`, parties: [
        versCours({ type: 'nombre', q: 'Calcule u(m).', label: 'u(m) =', valeur: .01 / 2 / R3, unite: 'g', signe: false, calc: true, rel: .03, affiche: '0,0029',
          diag: v => (proche(v, .01 / R3, .02) ? 'Tu as oublié le 2 du dénominateur.' : proche(v, .01 / 2 * R3, .02) ? 'Mets le dénominateur entre parenthèses : 0,01 ÷ (2 × √3).' : ''), solution: demo([`u(m) = ${fr('0,01', `2 × ${rac('3')}`)}`, '= 0,0029 g']) }) ] }]);
    return k;
  };

  const graduation = (t, A) => c => {
    const k = c.carte(t), u = A.g / R3;
    c.ajouter(k, `<div class="cours-bloc">
        <div class="cle"><p><b class="cle-titre">La seule formule à connaître :</b></p><p class="ph-formule grand">u(x) = ${fr('graduation', rac('3'))}</p></div>
        <p>La graduation est la valeur d'<b>une</b> division de l'appareil, dans l'unité de la mesure.</p>
      </div>
      ${exemple(`<p>Sur un thermomètre gradué tous les 0,5 °C, on lit T = 21,5 °C.</p>${INC.figEchelle({ min: 19, max: 24, grad: .5, num: 2, x: 21.5, unite: '°C' })}${demo([`u(T) = ${fr('0,5', rac('3'))}`, '= 0,29 °C'])}${res('T', 21.5, .5 / R3, '°C')}`)}`);
    c.aToi(k, [
      { titre: 'Une éprouvette graduée', enonce: `<p>On lit V = 46 mL sur une éprouvette :</p>${INC.figEchelle({ min: 40, max: 50, grad: 1, num: 5, x: 46, unite: 'mL' })}`, parties: [
        versCours({ type: 'nombre', q: 'Que vaut une graduation ?', label: '1 graduation =', valeur: 1, unite: 'mL', signe: false, solution: demo(['> De 40 à 45 mL, il y a 5 intervalles :', `${fr('45 − 40', '5')} = 1 mL`]), diag: v => (v === 5 || v === 10 ? `${v} mL, c'est l'écart entre deux traits numérotés : partage-le entre les intervalles.` : 'Compte les intervalles entre deux traits numérotés.') }),
        versCours({ type: 'nombre', q: 'L\'énoncé ne donne aucune formule. Calcule u(V).', label: 'u(V) =', valeur: 1 / R3, unite: 'mL', signe: false, calc: true, rel: .02, affiche: '0,58', diag: v => (proche(v, 1 / Math.sqrt(6), .02) ? 'Sans formule fournie, c\'est √3.' : diagU(1, 3)(v)), solution: demo([`u(V) = ${fr('1', rac('3'))}`, '= 0,58 mL']) }) ] },
      { titre: A.titre, enonce: `<p>${A.enonce} Aucune formule n'est fournie.</p>`, parties: [
        versCours({ type: 'resultat', q: `Calcule u(${A.gr}), puis écris le résultat.`, nom: A.gr, x: A.x, u, unite: A.unite, solution: demo([`u(${A.gr}) = ${fr(fmt(A.g), rac('3'))}`, `= ${ecrireU(u)} ${A.unite}`]) + res(A.gr, A.x, u, A.unite) }) ] }]);
    return k;
  };

  const retenirTypeB = () => E.retenir([
    '<p>Type B : une seule mesure.</p><p>Formule fournie par l\'énoncé : remplace, puis calcule.</p>',
    `<p>Aucune formule fournie par l'énoncé :</p><p class="ph-formule">u(x) = ${fr('graduation', rac('3'))}</p>`,
    '<p>± annonce la tolérance, ou précision, Δ. Ce n\'est pas u(x).</p>',
  ], [['module_3b_cours.html', 'Suite du cours : notice d\'un appareil →'], ['fiche_3.html', 'Fiche récapitulative']]);

  Object.assign(E, { vocabulaire, loiNormale, retenirVocabulaire, statistiques, retenirTypeA, formuleFournie, graduation, retenirTypeB });
})();
