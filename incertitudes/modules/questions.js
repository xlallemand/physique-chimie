/* ============================================================
   Questions communes aux quatre applications « Incertitudes de mesure », chargées par banque.js (2de, 1re)
   et banque-tle.js (Terminales). À charger après inc.js et calculatrices.js.
     INC.QC.arrondirU()              garder 2 chiffres significatifs
     INC.QC.ecrire([nom, x, u, U])   écrire un résultat
     INC.QC.erreur([nom, x, u, U])   trouver l'erreur dans un résultat écrit par un élève
     INC.QC.lireEcran(st, sig)       lire l'écart-type sur l'écran de sa calculatrice ; st : INC.stats ; sig : écrire σ(n−1)
   ============================================================ */
(function () {
  'use strict';
  const INC = window.INC;
  const { o, fq, demo, fmt, cs, hasard, SIG, ecrireU, ecrireX, decimales } = INC;

  function arrondirU() {
    const L = hasard([['0,0327', '0,033'], ['0,01964', '0,020'], ['0,2887', '0,29'], ['1,4142', '1,4'], ['0,0577', '0,058'], ['0,408', '0,41'], ['3,96', '4,0'], ['0,1249', '0,12']]), v = INC.lire(L[0]);
    const faux = [cs(v, 1), cs(v, 3), fmt(v, 2), fmt(v, 1)].filter((x, i, a) => x !== L[1] && a.indexOf(x) === i).slice(0, 3);
    return { theme: 'Arrondir l\'incertitude-type', parties: [fq.choix(`La calculatrice affiche u = ${L[0]}. Quelle écriture garder ?`, [o('ok', L[1])].concat(faux.map((x, i) => o('f' + i, x))), 'ok', { colonne: false, indice: 'Il faut 2 chiffres significatifs. Les zéros de gauche ne comptent pas, un zéro final compte.', solution: `<p>2 chiffres significatifs : u = ${L[1]}.</p>` })] };
  }
  function ecrire([n, x, u, U]) {
    const d = decimales(u);
    return { theme: 'Écrire un résultat', enonce: `<p>${n} = ${fmt(x)} ${U} et u(${n}) = ${fmt(u)} ${U}.</p>`, parties: [{ type: 'resultat', q: 'Écris le résultat comme dans un compte rendu.', nom: n, x, u, unite: U, solution: demo(['> 2 chiffres significatifs :', `u(${n}) = ${ecrireU(u)} ${U}`, `> ${d ? `${d} décimale${d > 1 ? 's' : ''}` : 'Aucune décimale'} :`, `${n} = ${ecrireX(x, u)} ${U}`]) }] };
  }
  function erreur([n, x, u, U]) {
    const X = ecrireX(x, u), V = ecrireU(u), b = hasard(['ok', 'd', 'c', 'u']), T = (a, c, e) => `${n} = ${a} ${U} avec l'incertitude-type u(${n}) = ${c}${e ? '' : ' ' + U}`, d = decimales(u);
    // trois chiffres pour u : la valeur s'arrête à la même décimale, pour qu'il ne reste qu'une erreur
    const u3 = cs(u, 3), d3 = (u3.split(',')[1] || '').length;
    const q = b === 'ok' ? T(X, V) : b === 'd' ? T(d ? fmt(x, d - 1) : fmt(x, 1), V) : b === 'c' ? T(fmt(x, d3), u3) : T(X, V, true);
    return { theme: 'Trouver l\'erreur', enonce: `<p>Un élève écrit :</p><p class="inc-res">${q}</p>`, parties: [fq.choix('Que faut-il en penser ?', [o('ok', 'Tout est correct.'), o('d', 'La valeur n\'a pas la même dernière décimale que l\'incertitude-type.'), o('c', 'L\'incertitude-type n\'a pas 2 chiffres significatifs.'), o('u', 'Il manque une unité.')], b, { colonne: true, melanger: false, indice: 'Vérifie dans l\'ordre : unités, 2 chiffres significatifs pour u, même dernière décimale.', solution: `<p>Écriture correcte :</p><p class="inc-res">${T(X, V)}</p>` })] };
  }
  function lireEcran(st, sig) {
    const m = INC.maCalculatrice() || INC.CALCULATRICES[0], a = v => String(+v.toPrecision(6)).replace('.', m.sep);
    return { theme: 'Lire l\'écran', enonce: `<p>Une calculatrice ${m.nom} affiche, entre autres :</p>`, figure: z => { z.innerHTML = `<div class="inc-cal" style="max-width:420px"><div class="inc-ecran inc-ecran-fx inc-ecran-lu"><div class="corps">${[[m.nomMoy, a(st.moy)], [m.nomSig, a(st.sigma)], [m.nomS, a(st.s)], [m.nomN, st.n]].map(x => `<div class="inc-l"><span>${x[0]}</span><b>= ${x[1]}</b></div>`).join('')}</div></div></div>`; },
      parties: [fq.choix(`Quelle ligne donne l'écart-type ${sig ? SIG : 'à garder'} ?`, [o('sig', m.nomSig), o('ok', m.nomS), o('m', m.nomMoy)], 'ok', { indices: { sig: `${sig ? 'Celui-là divise par n. ' : ''}Prends le plus grand des deux écarts-types.`, m: 'C\'est la moyenne.' }, solution: `<p>La ligne <b>${m.nomS}</b> : le plus grand des deux écarts-types.</p>` })] };
  }

  INC.QC = { arrondirU, ecrire, erreur, lireEcran };
})();
