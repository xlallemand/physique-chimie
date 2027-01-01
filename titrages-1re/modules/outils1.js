/* ============================================================
   Outils de l'application « Titrage » (Première spécialité), objet T1.
   À charger après ti.js, ti1.js et atelier.js (moteur TI de la terminale) ; les équations
   d'oxydoréduction utilisent l'outil de l'application « Oxydoréduction »
   (oxydoreduction-spe/modules : ox.js, demi.js, reaction.js, chargés AVANT ti.js).

   SITUATIONS (même format que TI.SITUATIONS, avec en plus)
     S.k       modèle ; S.redox [a, b] : couples de OX.COUPLES (l'oxydant de a réagit avec le réducteur de b)
     T1.SITUATIONS          situations de l'atelier
     T1.situation(test, k)  situation tirée au hasard (test(S) facultatif, k : modèle imposé)
     T1.texte(S, avec)      énoncé avec ses valeurs ; avec : la réaction est écrite aussi en oxydoréduction
                            (les autres réactions sont toujours données dans l'énoncé)
     T1.COULEURS[k]         changement de couleur à l'équivalence du titrage k

   PARTIES DE QUESTION (format de TI.PARTIES)
     T1.parties(S, etapes)  comme TI.atelier.parties, avec :
         'equation'   oxydoréduction : demi-équations et équation (REAC.partie) ; rien pour les autres réactions
         'fenetre'    oxydoréduction : une aire qui ouvre la même chose dans une fenêtre volante (atelier)
         'etablir'    établir la relation à l'équivalence avec un tableau d'avancement (4 parties)
         'couleur'    changement de couleur à l'équivalence
     T1.virage([id, monte]) question sur le changement de couleur d'un indicateur (graphes.js)
     T1.demoRelation(S)     la démonstration écrite, une étape par ligne
     T1.etiquettes(zone, api, o)  étiquettes à poser dans les cases d'un modèle HTML
     T1.complexe(p)         question complexe : un champ et « Je ne sais pas par où commencer »

   T1.figQuantites(q)       graphique des quantités restantes de A (burette) et de B (bécher) en fonction du volume versé
                            q = { A, B : formules ; a, b : coefficients ; c : concentration de A (mol/L) ; Veq, Vmax (mL) ;
                            numeros : courbes 1 (B) et 2 (A) au lieu des formules ; masque : V_éq non écrit }
   T1.curseurQuantites(q)   le même graphique avec un curseur V et le réactif limitant écrit avant, à et après l'équivalence

   T1.fenetre(o)            fenêtre volante (déplaçable ; tout l'écran sur téléphone)
   ============================================================ */
(function () {
  'use strict';
  const TI = window.TI, AT = TI.atelier, NB = '\u00a0';
  const { F, fr, fmt, sci, demo, de, esp, el, hasard, melanger, entre, secouer, equation, o: opt, MOLL, CALC } = TI;

  /* ============================================================
     SITUATIONS
     ============================================================ */
  const C = (s, v, t) => ({ s, v, t });
  const spect = (f, sol) => ({ f, diag: `${F(f)} est un ion spectateur de la solution ${de(sol)} : il ne réagit pas. Sur le schéma, on écrit l'espèce qui réagit.` });
  const pHCl = { f: 'Cl^-', diag: `${F('Cl^-')} est un ion spectateur de l'acide chlorhydrique : l'espèce qui réagit est ${F('H3O^+')} (voir la réaction).` };
  const Na = sol => spect('Na^+', sol), K = sol => spect('K^+', sol);
  const MN = 'permanganate de potassium';
  /* modèles : k, nature, bur et bec [solution, espèce, symbole de c], r et p (réaction), redox, plus (fin de l'énoncé) */
  const MODELES = [
    { k: 'thio-diiode', nature: 'redox', redox: ['I2', 'S4O6'], bur: ['thiosulfate de sodium', 'S2O3^2-', 'c<sub>1</sub>'], bec: ['diiode', 'I2', 'c<sub>2</sub>'],
      r: [[1, 'I2'], [2, 'S2O3^2-']], p: [[2, 'I^-'], [1, 'S4O6^2-']], pieges: [Na('thiosulfate de sodium')] },
    { k: 'mn-fer', nature: 'redox', redox: ['MnO4', 'Fe3'], bur: [MN, 'MnO4^-', 'c<sub>1</sub>'], bec: ['sulfate de fer(II)', 'Fe^2+', 'c<sub>2</sub>'],
      r: [[1, 'MnO4^-'], [5, 'Fe^2+'], [8, 'H^+']], p: [[1, 'Mn^2+'], [5, 'Fe^3+'], [4, 'H2O']], pieges: [K(MN), spect('SO4^2-', 'sulfate de fer(II)')] },
    { k: 'mn-peroxyde', nature: 'redox', redox: ['MnO4', 'O2'], bur: [MN, 'MnO4^-', 'c<sub>1</sub>'], bec: ['eau oxygénée', 'H2O2', 'c<sub>2</sub>'],
      r: [[2, 'MnO4^-'], [5, 'H2O2'], [6, 'H^+']], p: [[2, 'Mn^2+'], [5, 'O2'], [8, 'H2O']], pieges: [K(MN)] },
    { k: 'mn-oxalique', nature: 'redox', redox: ['MnO4', 'CO2'], bur: [MN, 'MnO4^-', 'c<sub>1</sub>'], bec: ['acide oxalique', 'H2C2O4', 'c<sub>2</sub>'],
      r: [[2, 'MnO4^-'], [5, 'H2C2O4'], [6, 'H^+']], p: [[2, 'Mn^2+'], [10, 'CO2'], [8, 'H2O']], pieges: [K(MN)] },
    { k: 'diiode-so2', nature: 'redox', redox: ['I2', 'SO4'], bur: ['diiode', 'I2', 'c<sub>1</sub>'], bec: ['dioxyde de soufre', 'SO2', 'c<sub>2</sub>'],
      r: [[1, 'I2'], [1, 'SO2'], [2, 'H2O']], p: [[2, 'I^-'], [1, 'SO4^2-'], [4, 'H^+']], pieges: [{ f: 'SO4^2-', diag: `${F('SO4^2-')} se forme pendant la réaction (couple ${F('SO4^2-')} / ${F('SO2')}) : ce n'est pas un réactif.` }] },
    { k: 'soude-HCl', nature: 'ab', bur: ['soude', 'HO^-', 'c<sub>b</sub>'], bec: ['acide chlorhydrique', 'H3O^+', 'c<sub>a</sub>'], r: [[1, 'H3O^+'], [1, 'HO^-']], p: [[2, 'H2O']], pieges: [pHCl, Na('soude')] },
    { k: 'soude-ethanoique', nature: 'ab', bur: ['soude', 'HO^-', 'c<sub>b</sub>'], bec: ['acide éthanoïque', 'CH3COOH', 'c<sub>a</sub>'], r: [[1, 'CH3COOH'], [1, 'HO^-']], p: [[1, 'CH3COO^-'], [1, 'H2O']], pieges: [Na('soude')] },
    { k: 'soude-ascorbique', nature: 'ab', bur: ['soude', 'HO^-', 'c<sub>b</sub>'], bec: ['acide ascorbique', 'C6H8O6', 'c<sub>a</sub>'], r: [[1, 'C6H8O6'], [1, 'HO^-']], p: [[1, 'C6H7O6^-'], [1, 'H2O']], pieges: [Na('soude')] },
    { k: 'HCl-ammoniac', nature: 'ab', bur: ['acide chlorhydrique', 'H3O^+', 'c<sub>a</sub>'], bec: ['ammoniac', 'NH3', 'c<sub>b</sub>'], r: [[1, 'NH3'], [1, 'H3O^+']], p: [[1, 'NH4^+'], [1, 'H2O']], pieges: [pHCl] },
    { k: 'argent-chlorure', nature: 'precip', bur: ['nitrate d\'argent', 'Ag^+', 'c<sub>1</sub>'], bec: ['chlorure de sodium', 'Cl^-', 'c<sub>2</sub>'], r: [[1, 'Ag^+'], [1, 'Cl^-']], p: [[1, 'AgCl']], pieges: [spect('NO3^-', 'nitrate d\'argent'), Na('chlorure de sodium')] },
  ];
  const ACIDE = 'La solution du bécher est acidifiée (ions H<sup>+</sup> en excès).';
  const couple = c => `${F(c.ox)}${NB}/${NB}${F(c.red)}`;
  // fin de l'énoncé : les couples (oxydoréduction) ou la réaction, toujours donnée
  function fin(m) {
    if (m.nature !== 'redox') return ` Réaction de titrage : ${equation(m.r, m.p)}.`;
    const P = window.OX.COUPLES;
    return ` ${m.r.some(t => t[1] === 'H^+') ? ACIDE + ' ' : ''}Couples : ${couple(P[m.redox[0]])} et ${couple(P[m.redox[1]])}.`;
  }
  const modele = k => MODELES.find(m => m.k === k);
  // valeurs : { c, V, VB } nombres ; txt : textes de l'énoncé
  function construire(m, v, o) {
    const ecr = x => `${sci(x, v.cs || 2)} ${MOLL}`;
    const S = {
      id: m.k, k: m.k, nature: m.nature, redox: m.redox, cs: v.cs || 2,
      bur: { sol: m.bur[0], esp: m.bur[1], c: C(m.bur[2], v.c, ecr(v.c)), V: C('V<sub>éq</sub>', v.V, `${fmt(v.V, 1)} mL`) },
      bec: { sol: m.bec[0], esp: m.bec[1], c: C(m.bec[2], null, `${m.bec[2]} inconnue`), V: C('V<sub>0</sub>', v.VB, `${fmt(v.VB, 1)} mL`) },
      pieges: m.pieges, r: m.r, p: m.p, autres: [],
    };
    S.enonce = `On prélève à la pipette jaugée {bec.V} d'une solution ${de(esp(m.bec[0]))} de concentration {bec.c}. On la titre par une solution ${de(esp(m.bur[0]))} de concentration {bur.c}. Le volume versé à l'équivalence est {bur.V}.${fin(m)}`;
    return Object.assign(S, o);
  }
  function situation(test, k) {
    let S;
    for (let i = 0; i < 300; i++) {
      // deux fois sur trois une oxydoréduction (programme de première)
      const n = Math.random() < .66 ? 'redox' : hasard(['ab', 'ab', 'ab', 'precip']);
      const m = k ? modele(k) : hasard(MODELES.filter(x => x.nature === n));
      S = construire(m, { c: hasard([1.0e-2, 2.0e-2, 5.0e-2]), V: entre(80, 180) / 10, VB: hasard([10.0, 20.0]) }, { nom: 'Au hasard' });
      if (!test || test(S)) return S;
    }
    return S;
  }
  // énoncé avec ses valeurs ; avec : la réaction d'oxydoréduction est écrite aussi
  const texte = (S, avec) => `<p>${S.enonce.replace(/\{(bur|bec)\.(c|V)\}/g, (m, r, g) => S[r][g].t)}</p>${avec && S.nature === 'redox' ? `<p>Réaction de titrage : ${equation(S.r, S.p)}</p>` : ''}`;

  /* ---------- situations de l'atelier ----------
     celles de l'atelier de terminale (réactions acide-base données), et davantage d'oxydoréductions */
  const reprise = (id, nom) => {
    const S = TI.SITUATIONS.find(s => s.id === id);
    return Object.assign({}, S, { id: 'a' + id, nom, enonce: S.enonce + ` Réaction de titrage : ${equation(S.r, S.p)}.` });
  };
  // protocole sans valeurs : tout est littéral
  const litteral = (S, sym) => Object.assign(S, {
    bur: Object.assign({}, S.bur, { c: C(sym[0], null, sym[0]), V: C(sym[1], null, sym[1]) }), bec: Object.assign({}, S.bec, { c: C(sym[2], null, `${sym[2]} inconnue`), V: C(sym[3], null, sym[3]) }) });
  const LISTE = () => [
    reprise('cours', 'Cours'),
    construire(modele('thio-diiode'), { c: 1.0e-2, V: 12.4, VB: 20.0 }, { id: 'diiode', nom: 'Diiode' }),
    reprise('2', 'Acide lactique'),
    construire(modele('mn-peroxyde'), { c: 2.0e-2, V: 14.2, VB: 10.0 }, { id: 'peroxyde', nom: 'Eau oxygénée' }),
    reprise('3', 'Éthanoate de sodium'),
    construire(modele('diiode-so2'), { c: 5.0e-3, V: 9.6, VB: 20.0 }, { id: 'so2', nom: 'Dioxyde de soufre' }),
    litteral(construire(modele('mn-fer'), { c: 1, V: 1, VB: 1 }, { id: 'fer', nom: 'Fer(II), sans valeurs' }), ['c<sub>b</sub>', 'V<sub>éq</sub>', 'c<sub>a</sub>', 'V<sub>a</sub>']),
    reprise('5a', 'Acide méthanoïque, sans valeurs'),
    reprise('5b', 'Acide chlorhydrique, sans valeurs'),
  ];

  /* ---------- couleur de la solution du bécher ---------- */
  const COULEURS = {
    'thio-diiode': { ajout: 'On ajoute un peu d\'empois d\'amidon (bleu foncé en présence de diiode).', avant: 'bleu foncé', apres: 'incolore',
      pourquoi: `Avant l'équivalence, il reste du diiode ${F('I2')} : l'empois d'amidon est bleu foncé. À l'équivalence, tout le diiode a réagi : le bleu disparaît.` },
    'diiode-so2': { ajout: 'On ajoute un peu d\'empois d\'amidon (bleu foncé en présence de diiode).', avant: 'incolore', apres: 'bleu foncé',
      pourquoi: `Avant l'équivalence, le diiode ${F('I2')} versé est aussitôt consommé : la solution reste incolore. Juste après, il n'y a plus de ${F('SO2')} : le diiode reste dans le bécher et l'empois d'amidon devient bleu foncé.` },
  };
  const violet = X => ({ ajout: `Les ions permanganate ${F('MnO4^-')} sont violets ; les autres espèces sont pratiquement incolores.`, avant: 'incolore', apres: 'rose-violet',
    pourquoi: `Avant l'équivalence, les ions ${F('MnO4^-')} versés sont aussitôt consommés : la solution reste incolore. Juste après, il n'y a plus de ${F(X)} : les ions ${F('MnO4^-')} restent dans le bécher et la teinte rose persiste.` });
  COULEURS['mn-fer'] = violet('Fe^2+'); COULEURS['mn-peroxyde'] = violet('H2O2'); COULEURS['mn-oxalique'] = violet('H2C2O4');
  function partieCouleur(S, q) {
    const c = COULEURS[S.k], intrus = [c.avant, c.apres].includes('bleu foncé') ? 'rose-violet' : 'bleu foncé';
    return { type: 'choix', q: q || `${c.ajout} Quel changement de couleur observes-tu dans le bécher à l'équivalence ?`,
      options: [opt('ok', `${c.avant} → ${c.apres}`), opt('inv', `${c.apres} → ${c.avant}`), opt('x', `${c.avant} → ${intrus}`)], bonne: 'ok',
      indices: { inv: `Tu as inversé avant et après. ${c.pourquoi.split('. ')[0]}.`, x: `${c.ajout} Demande-toi quelle espèce colorée est présente avant, puis après l'équivalence.` },
      correction: `<p>${c.pourquoi}</p>` };
  }

  /* ---------- indicateur coloré (graphes.js) ----------
     couleurIndic(I, acide) : { r, g, b, a } pour TI.becher
     virage([indicateur, monte]) : question ; monte : acide titré par la soude, sinon base titrée par l'acide */
  const bleu = { r: 30, g: 40, b: 140, a: .8 };                       // empois d'amidon avec du diiode
  function couleurIndic(I, acide) {
    const m = (acide ? I.cA : I.cB).match(/[\d.]+/g);
    return I[acide ? 'acide' : 'base'] === 'incolore' || !m || m.length < 3 ? null : { r: +m[0], g: +m[1], b: +m[2], a: m[3] === undefined ? 1 : +m[3] };
  }
  function virage([id, monte]) {
    const I = TI.INDIC[id], autre = hasard(Object.values(TI.INDIC).filter(x => x.id !== id)), nom = TI.cap(TI.leIndic(I));
    const de1 = monte ? I.acide : I.base, a1 = monte ? I.base : I.acide;
    const bec = monte ? (id === 'BBT' ? 'acide chlorhydrique' : 'acide éthanoïque') : id === 'BBT' ? 'soude' : 'ammoniac', bur = monte ? 'soude' : 'acide chlorhydrique';
    const M = MODELES.find(m => m.bur[0] === bur && m.bec[0] === bec) || { r: [[1, 'HO^-'], [1, 'H3O^+']], p: [[2, 'H2O']] };
    const opts = [opt('inv', `${a1} → ${de1}`), opt('ok', `${de1} → ${a1}`), opt('x', monte ? `${autre.acide} → ${autre.base}` : `${autre.base} → ${autre.acide}`)];
    const pourquoi = monte ? `Avant l'équivalence, il reste de l'acide : ${TI.leIndic(I)} est ${I.acide}. Après, la soude est en excès : ${TI.leIndic(I)} est ${I.base}.` : `Avant l'équivalence, il reste de la base : ${TI.leIndic(I)} est ${I.base}. Après, l'acide versé est en excès : ${TI.leIndic(I)} est ${I.acide}.`;
    return { theme: 'Indicateur coloré', enonce: `<p>On titre une solution ${de(esp(bec))} (bécher) par une solution ${de(esp(bur))} (burette). ${nom} est ${I.acide} en milieu acide et ${I.base} en milieu basique.</p><p>Réaction de titrage : ${equation(M.r, M.p)}</p>`,
      parties: [{ type: 'choix', q: 'Quel changement de couleur observes-tu à l\'équivalence ?', options: melanger(opts), bonne: 'ok',
        indices: { inv: `Au départ, le bécher contient ${monte ? 'l\'acide : c\'est la couleur en milieu acide' : 'la base : c\'est la couleur en milieu basique'} qu'on voit en premier.`, x: `Ce sont les couleurs ${TI.duIndic(autre)}, pas celles de l'énoncé.` },
        solution: `<p>${pourquoi}</p>`, correction: `<p>${pourquoi}</p>` }] };
  }

  /* ============================================================
     ÉTIQUETTES À POSER DANS LES CASES D'UN MODÈLE
     o = { html (cases : T1.trou(id, nom)), jetons [{ id, h, ou (id de la case), diag ou diag(case) }], note }
     On touche l'étiquette, puis la case (ou on la fait glisser) ; une étiquette mal placée est refusée.
     ============================================================ */
  const trou = (s, nom) => `<span class="ti-cv-slot t1-trou" data-s="${s}" tabindex="0" role="button" aria-label="${nom}">…</span>`;
  function etiquettes(zone, api, o) {
    const J = melanger(o.jetons);
    zone.insertAdjacentHTML('beforeend', `<div class="t1-eti"><div class="ti-pal">${J.map(j => `<button type="button" class="ti-chip" data-id="${j.id}">${j.h}</button>`).join('')}</div>
      ${o.html}<p class="ti-petit">${o.note || 'Touche une étiquette, puis la case où elle va (ou fais-la glisser).'}</p></div>`);
    const box = zone.lastElementChild, trous = Array.from(box.querySelectorAll('.ti-cv-slot')), faits = new Set();
    let choisie = null, fini = false;
    const choisir = c => { box.querySelectorAll('.ti-chip.choisie').forEach(x => x.classList.remove('choisie')); choisie = c; if (c) c.classList.add('choisie'); };
    const remplir = (t, j) => { faits.add(t.dataset.s); t.innerHTML = `<span>${j.h}</span>`; t.classList.add('ok'); t.removeAttribute('tabindex'); };
    function poser(c, t) {
      if (fini || api.fini() || faits.has(t.dataset.s)) return;
      choisir(null);
      const j = J.find(x => x.id === c.dataset.id);
      if (j.ou !== t.dataset.s) { secouer(t); api.erreur(typeof j.diag === 'function' ? j.diag(t.dataset.s) : j.diag); return; }
      api.effacer();
      remplir(t, j);
      c.classList.add('posee'); c.disabled = true;
      if (faits.size === trous.length) { fini = true; finir(); api.reussi(); }
    }
    const finir = () => { box.querySelector('.ti-pal').remove(); box.querySelector('.ti-petit').remove(); };
    box.querySelectorAll('.ti-chip').forEach(c => {
      let x0 = 0, y0 = 0;
      c.addEventListener('pointerdown', ev => { x0 = ev.clientX; y0 = ev.clientY; }, true);
      window.DragDrop.enable(c, {
        zoneSelector: '.ti-cv-slot', dragOverClass: 'sc-over', seuil: 8, onStart: TI.debutDefil, onCancel: TI.finDefil,
        onDrop: (item, z, ev) => {
          TI.finDefil();
          if (fini || item.disabled) return;
          if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) { choisir(choisie === item ? null : item); return; }
          if (z && box.contains(z)) poser(item, z); else choisir(null);
        },
      });
      c.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && !fini) { ev.preventDefault(); choisir(choisie === c ? null : c); } });
    });
    trous.forEach(t => {
      const go = () => { if (choisie) poser(choisie, t); };
      t.addEventListener('click', go);
      t.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
    });
    return { montrer() { if (fini) return; fini = true; trous.forEach(t => remplir(t, J.find(j => j.ou === t.dataset.s))); finir(); } };
  }

  /* ============================================================
     ÉTABLIR LA RELATION À L'ÉQUIVALENCE
     Tableau d'avancement dont l'état initial est ce qui a été versé à l'équivalence :
     les deux réactifs disparaissent à l'état final, d'où deux expressions de x_max.
     ============================================================ */
  const X = 'x<sub>max</sub>';
  const kx = (k, h) => (k === 1 ? '' : k + NB) + h;
  const cvT = S => `${S.bur.c.s}${NB}×${NB}${S.bur.V.s}`, cvB = S => `${S.bec.c.s}${NB}×${NB}${S.bec.V.s}`;
  const relationCV = S => { const { a, b } = TI.coefs(S); return `${fr(cvT(S), a)} = ${fr(cvB(S), b)}`; };
  function demoRelation(S) {
    const { a, b } = TI.coefs(S);
    return demo(['> à l\'équivalence, les deux réactifs ont entièrement disparu :',
      `${cvT(S)} − ${kx(a, X)} = 0`, `⟺ ${X} = ${fr(cvT(S), a)}`, '> et',
      `${cvB(S)} − ${kx(b, X)} = 0`, `⟺ ${X} = ${fr(cvB(S), b)}`, '> donc', `<span class="c">${relationCV(S)}</span>`]);
  }
  // tableau d'avancement (deux réactifs du titrage) ; cases : { iT, iB, fT, fB }
  function tableau(S, cases) {
    const { a, b } = TI.coefs(S);
    return `<div class="crs-defile"><table class="crs-tab t1-tab"><thead><tr><th>État</th><th>Avancement</th><th>${kx(a, F(S.bur.esp))}<br><small>versé (burette)</small></th><th>${kx(b, F(S.bec.esp))}<br><small>dans le bécher</small></th></tr></thead>
      <tbody><tr><td>initial<small class="t1-av">x${NB}=${NB}0</small></td><td>0</td><td>${cases.iT}</td><td>${cases.iB}</td></tr><tr><td>final<small class="t1-av">x${NB}=${NB}${X}</small></td><td>${X}</td><td>${cases.fT}</td><td>${cases.fB}</td></tr></tbody></table></div>`;
  }
  const casesJustes = S => { const { a, b } = TI.coefs(S); return { iT: cvT(S), iB: cvB(S), fT: `${cvT(S)} − ${kx(a, X)}`, fB: `${cvB(S)} − ${kx(b, X)}` }; };
  function etablir(S) {
    const { a, b } = TI.coefs(S), T = F(S.bur.esp), B = F(S.bec.esp), J = casesJustes(S);
    const nomCase = { iT: `quantité de ${T} à l'état initial`, iB: `quantité de ${B} à l'état initial`, fT: `quantité de ${T} à l'état final`, fB: `quantité de ${B} à l'état final` };
    const sans = h => h.replace(/<[^>]+>/g, '');
    const trous = {}; Object.keys(J).forEach(k => { trous[k] = trou(k, sans(nomCase[k])); });
    // pourquoi cette étiquette ne va pas dans cette case
    const diagCase = id => s => {
      if (id[0] !== s[0]) return s[0] === 'i' ? `À l'état initial, l'avancement est nul : rien n'a encore été consommé, on n'enlève rien.` : `À l'état final, il faut enlever ce qui a été consommé : coefficient × ${X}.`;
      return id[1] === 'T' ? `${S.bur.c.s} et ${S.bur.V.s} sont les grandeurs de la burette : elles donnent la quantité de ${T}.` : `${S.bec.c.s} et ${S.bec.V.s} sont les grandeurs du bécher : elles donnent la quantité de ${B}.`;
    };
    const jT = Object.keys(J).map(id => ({ id, h: J[id], ou: id, diag: diagCase(id) }));
    // pièges : volumes croisés, coefficient oublié ou pris à l'autre réactif
    jT.push({ id: 'x', h: `${S.bur.c.s}${NB}×${NB}${S.bec.V.s}`, ou: null, diag: `n = c × V avec c et V de la <b>même</b> solution : ${S.bur.c.s} (burette) va avec ${S.bur.V.s}, pas avec ${S.bec.V.s}.` });
    if (a !== b) {
      const [n, bon, f, nom] = a > b ? [cvT(S), a, b, T] : [cvB(S), b, a, B];
      jT.push({ id: 'y', h: `${n} − ${kx(f, X)}`, ou: null, diag: `Le coefficient de ${nom} dans l'équation est ${bon} : quand l'avancement vaut ${X}, il en disparaît ${bon}${NB}${X}.` });
    }
    const jX = [{ id: 'T', h: fr(cvT(S), a), ou: 'T', diag: `Cette expression vient de l'autre ligne : isole ${X} dans l'égalité écrite juste à gauche.` }, { id: 'B', h: fr(cvB(S), b), ou: 'B', diag: `Cette expression vient de l'autre ligne : isole ${X} dans l'égalité écrite juste à gauche.` }];
    if (a !== 1) jX.push({ id: 'mT', h: `${a}${NB}×${NB}${cvT(S)}`, ou: null, diag: `${a}${NB}${X} = ${cvT(S)} : pour isoler ${X}, on <b>divise</b> par ${a}.` });
    if (b !== 1) jX.push({ id: 'mB', h: `${b}${NB}×${NB}${cvB(S)}`, ou: null, diag: `${b}${NB}${X} = ${cvB(S)} : pour isoler ${X}, on <b>divise</b> par ${b}.` });
    if (a === 1 && b === 1) jX.push({ id: 'z', h: fr(cvT(S), 2), ou: null, diag: `Les deux coefficients valent 1 : on divise par 1.` });
    const ligneX = (g, s) => `<p class="t1-ligne"><span>${g} = 0</span><span class="t1-ssi"><span>⟺ ${X} =</span> ${trou(s, 'expression de x max')}</span></p>`;
    // conclusion
    const opts = [opt('ok', relationCV(S))], ind = {};
    if (a !== b) {
      opts.push(opt('inv', `${fr(cvT(S), b)} = ${fr(cvB(S), a)}`)); ind.inv = `Chaque quantité est divisée par le coefficient de <b>sa</b> propre espèce : ${a} pour ${T}, ${b} pour ${B}.`;
      opts.push(opt('oubli', `${cvT(S)} = ${cvB(S)}`)); ind.oubli = 'Les quantités ne sont pas égales : ce sont les deux expressions de x<sub>max</sub> (avec les coefficients) qui le sont.';
    } else {
      opts.push(opt('x', `${fr(`${S.bur.c.s}${NB}×${NB}${S.bec.V.s}`, a)} = ${fr(`${S.bec.c.s}${NB}×${NB}${S.bur.V.s}`, b)}`)); ind.x = 'Garde ensemble c et V de la même solution : relis les deux expressions de x<sub>max</sub>.';
      opts.push(opt('v', `${S.bur.c.s} = ${S.bec.c.s}`)); ind.v = 'Les volumes ne se simplifient pas : V<sub>éq</sub> et le volume du bécher sont différents.';
    }
    return [
      { type: 'choix', q: 'À l\'équivalence, que sont devenus les deux réactifs du titrage ?', colonne: true,
        options: [opt('ok', 'Ils ont été entièrement consommés tous les deux'), opt('t', `Il reste ${de(T)} en excès`), opt('b', `Il reste ${de(B)} en excès`)], bonne: 'ok',
        indices: { t: `C'est le cas <b>après</b> l'équivalence : le réactif versé n'est plus consommé et s'accumule.`, b: `C'est le cas <b>avant</b> l'équivalence : l'espèce titrée n'a pas encore entièrement réagi.` },
        correction: '<p>À l\'équivalence, les réactifs ont été introduits dans les proportions stœchiométriques : les deux ont entièrement disparu, leurs quantités finales sont nulles.</p>' },
      { type: 'perso', q: `Complète le tableau d'avancement : à l'état initial, ce qui a été introduit à l'équivalence ; à l'état final, ce qui reste quand l'avancement vaut ${X}.`,
        monter: (z, api) => etiquettes(z, api, { html: tableau(S, trous), jetons: jT }),
        correction: `<p>État initial : n = c × V pour chaque solution. État final : chaque réactif perd son coefficient × ${X}.</p>` },
      { type: 'perso', q: `Les deux quantités finales sont nulles. Isole ${X} dans chaque égalité.`,
        monter: (z, api) => etiquettes(z, api, { html: `<div class="t1-lignes">${ligneX(J.fT, 'T')}${ligneX(J.fB, 'B')}</div>`, jetons: jX }),
        correction: `<p>On divise chaque quantité par le coefficient de l'espèce.</p>` },
      { type: 'choix', q: `${X} a une seule valeur. Quelle relation à l'équivalence en déduis-tu ?`, options: opts, bonne: 'ok', indices: ind, correction: demoRelation(S) },
    ];
  }

  /* ============================================================
     ÉQUATION D'OXYDORÉDUCTION (outil de l'application « Oxydoréduction »)
     ============================================================ */
  const couples = S => ({ a: window.OX.COUPLES[S.redox[0]], b: window.OX.COUPLES[S.redox[1]] });
  // demi-équation écrite dans le sens de la réaction (oxydation : couple lu de droite à gauche), multipliée par m
  function demi(couple, oxydation, m) {
    const T = window.REAC.reaction(couple, couple).A, t = window.REAC.ecrire(oxydation ? window.REAC.inverser(T) : T, '=').replace(/\s=\s/, `${NB}=${NB}`);
    return m > 1 ? `${m}${NB}×${NB}(${NB}${t}${NB})` : t;
  }
  const partieRedox = (S, o) => window.REAC.partie(Object.assign(couples(S), { niveau: 1 }, o));

  /* ---------- Fenêtre volante ----------
     o = { titre, ancre (élément de la page : la fenêtre disparaît avec lui), retour (élément qui reprend le focus) }
     Ordinateur, tablette : déplaçable par sa barre de titre, la page reste utilisable derrière.
     Téléphone : tout l'écran. Fermer ne perd rien : le contenu est gardé jusqu'à la prochaine ouverture.
     (pas de <dialog> modal : la copie qui suit le doigt pendant un glisser passerait derrière) */
  function fenetre(o) {
    const f = el('div', 't1-fen', `<div class="t1-fen-b"><b>${o.titre}</b><button type="button" class="t1-fen-x" aria-label="Fermer la fenêtre">×</button></div><div class="t1-fen-c"></div>`);
    f.setAttribute('role', 'dialog'); f.setAttribute('aria-label', o.titre); f.tabIndex = -1; f.hidden = true;
    document.body.appendChild(f);
    const barre = f.querySelector('.t1-fen-b'), tel = matchMedia('(max-width: 700px)');
    let pos = null;
    // garde la fenêtre dans l'écran
    function placer() {
      if (tel.matches) { f.style.left = f.style.top = f.style.maxHeight = ''; return; }
      const w = f.offsetWidth, h = f.offsetHeight;
      if (!pos) pos = { x: (innerWidth - w) / 2, y: Math.max(12, (innerHeight - h) / 3) };
      pos.x = Math.min(Math.max(8, pos.x), Math.max(8, innerWidth - w - 8));
      pos.y = Math.min(Math.max(8, pos.y), Math.max(8, innerHeight - Math.min(h, 340)));
      // plus bas, elle raccourcit : son contenu défile, rien ne sort de l'écran
      f.style.maxHeight = (innerHeight - pos.y - 8) + 'px';
      f.style.left = pos.x + 'px'; f.style.top = pos.y + 'px';
    }
    let glisse = null;
    barre.addEventListener('pointerdown', e => {
      if (tel.matches || e.target.closest('button')) return;
      glisse = { x: e.clientX - pos.x, y: e.clientY - pos.y };
      barre.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    barre.addEventListener('pointermove', e => { if (glisse) { pos = { x: e.clientX - glisse.x, y: e.clientY - glisse.y }; placer(); } });
    ['pointerup', 'pointercancel'].forEach(t => barre.addEventListener(t, () => { glisse = null; }));
    const touche = e => { if (e.key === 'Escape') { e.stopPropagation(); fermer(); } };
    function ouvrir() {
      f.hidden = false;
      document.documentElement.classList.add('t1-fen-ouverte');
      placer(); f.focus({ preventScroll: true });
      addEventListener('resize', placer); document.addEventListener('keydown', touche);
    }
    function fermer() {
      if (f.hidden) return;
      f.hidden = true;
      document.documentElement.classList.remove('t1-fen-ouverte');
      removeEventListener('resize', placer); document.removeEventListener('keydown', touche);
      const r = o.retour && o.retour();
      if (r && r.isConnected) r.focus({ preventScroll: true });
    }
    f.querySelector('.t1-fen-x').onclick = fermer;
    // la question a disparu de la page (autre situation) : la fenêtre aussi
    const veille = new MutationObserver(() => { if (!o.ancre.isConnected) { veille.disconnect(); fermer(); f.remove(); } });
    veille.observe(document.body, { childList: true, subtree: true });
    return { el: f, zone: f.querySelector('.t1-fen-c'), ouvrir, fermer };
  }

  // l'aire « à trouver » de l'atelier : elle ouvre la fenêtre où l'on écrit les deux demi-équations
  function partieFenetre(S) {
    const { a, b } = couples(S), sol = window.REAC.solutionHTML(window.REAC.reaction(a, b));
    return { type: 'perso', q: 'Trouve l\'équation de la réaction de titrage.', correction: sol,
      monter(zone, api) {
        const aire = el('button', 't1-aire', `<span class="t1-aire-eq">${F(a.ox)} + ${F(b.red)} → ?</span><span class="t1-aire-t">Écrire les deux demi-équations</span>`);
        aire.type = 'button';
        zone.appendChild(aire);
        let fen = null;
        aire.onclick = () => {
          if (!fen) {
            fen = fenetre({ titre: 'Réaction d\'oxydoréduction', ancre: aire, retour: () => aire });
            fen.zone.innerHTML = `<p class="t1-fen-i">${F(S.bur.esp)} (burette) réagit avec ${F(S.bec.esp)} (bécher). Couples : ${couple(a)} et ${couple(b)}.</p><div data-o></div><div data-r></div>`;
            const ret = fen.zone.querySelector('[data-r]');
            window.REAC.outil(fen.zone.querySelector('[data-o]'), { a, b, niveau: 1, guide: true, aideEtapes: true, api: {
              fini: api.fini, compterErreur: api.compterErreur, effacer() { ret.innerHTML = ''; },
              message(h) { ret.innerHTML = `<p class="ph-msg">${h}</p>`; },
              erreur(h) { api.compterErreur(); ret.innerHTML = `<div class="callout-danger er-retour"><p><b class="er-ko">Ce n'est pas ça.</b> ${h}</p></div>`; },
              reussi() {
                aire.classList.add('hidden');
                api.reussi();
                ret.innerHTML = `<div class="callout-success er-retour"><p><b class="er-ok">Équation trouvée !</b> Elle est recopiée sous le schéma.</p><p class="t1-fen-eq">${equation(S.r, S.p)}</p>
                  <div class="er-actions"><button type="button" class="btn-primary">Fermer et continuer →</button></div></div>`;
                const go = ret.querySelector('button');
                go.onclick = fen.fermer;
                setTimeout(() => { ret.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 80);
              } } });
          }
          fen.ouvrir();
        };
        return { montrer() { if (fen) fen.fermer(); aire.classList.add('hidden'); } };
      } };
  }

  /* ============================================================
     PARTIES
     ============================================================ */
  function parties(S, etapes, o) {
    return etapes.flatMap(e => {
      if (e === 'equation') return S.nature === 'redox' ? [partieRedox(S, o)] : [];
      if (e === 'fenetre') return S.nature === 'redox' ? [partieFenetre(S)] : [];
      if (e === 'etablir') return etablir(S);
      if (e === 'couleur') return [partieCouleur(S)];
      return AT.parties(S, [e]);
    });
  }

  /* Question complexe (comme en terminale) : un champ, « Valider », et « Je ne sais pas par où
     commencer » qui affiche le réflexe puis les étapes (p.reflexe, p.etapes) ; 1 point au mieux après les étapes */
  function complexe(p) {
    return Object.assign({ type: 'perso', monter(zone, api) {
      const d = el('div', 'ti-complexe', `<div class="ph-valeur"><span class="ph-lab">${p.label}</span><span data-ch></span><span class="ph-unite">${p.unite}</span>${CALC}</div>
        <div class="er-actions"><button type="button" class="btn-primary" data-v>Valider</button><button type="button" class="btn-secondary" data-e>Je ne sais pas par où commencer</button></div>
        <div data-r></div><div class="ti-complexe-etapes" hidden></div>`);
      zone.appendChild(d);
      const ch = TI.champ({ signe: false });
      d.querySelector('[data-ch]').appendChild(ch.el);
      const bV = d.querySelector('[data-v]'), bE = d.querySelector('[data-e]'), et = d.querySelector('.ti-complexe-etapes');
      const finir = () => { ch.desactiver(true); bV.parentElement.remove(); };
      const valider = () => {
        if (api.fini()) return;
        const v = TI.lire(ch.input.value);
        if (isNaN(v)) { api.message('Écris un nombre (avec une virgule si besoin).'); return; }
        if (TI.proche(v, p.valeur, p.rel)) { finir(); et.hidden = true; api.reussi(); return; }
        api.erreur((p.diag && p.diag(v)) || 'Vérifie ton raisonnement, ou demande de l\'aide.');
      };
      bV.onclick = valider;
      ch.input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
      ch.input.addEventListener('input', () => api.effacer());
      bE.onclick = () => {
        if (api.fini() || !et.hidden) return;
        api.effacer(); api.compterErreur();
        et.hidden = false; bE.disabled = true;
        et.innerHTML = `<div class="cle"><p><b class="cle-titre">Le réflexe.</b> ${p.reflexe}</p></div><p class="ph-msg">Si tu préfères, reprends ta feuille avec ce réflexe et valide ta réponse au-dessus. Sinon, suis les étapes.</p><div></div>`;
        TI.question(et.lastElementChild, { parties: p.etapes().map(x => Object.assign({}, x)) }, { fin() { ch.input.value = p.affiche; finir(); api.reussi(); } }, 'exercice');
        setTimeout(() => et.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
      };
      return { montrer() { ch.input.value = p.affiche; if (bV.isConnected) finir(); et.hidden = true; } };
    } }, p);
  }

  /* ---------- Quantités restantes dans le bécher pendant le titrage ----------
     Avant V_éq : A versé est consommé, B diminue ; après V_éq : il n'y a plus de B, A s'accumule. Quantités en mmol. */
  const restes = (q, V) => ({ A: Math.max(0, q.c * (V - q.Veq)), B: Math.max(0, q.b / q.a * q.c * (q.Veq - V)) });
  // formule écrite en indices et exposants Unicode (texte d'une figure SVG)
  const HAUT = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻' };
  const plate = f => { const [c, e] = f.split('^'); return c.replace(/\d/g, d => String.fromCharCode(0x2080 + +d)) + (e || '').replace(/./g, x => HAUT[x] || x); };
  function dessinQuantites(q, W, V) {
    const { txt, COUL } = TI, w = Math.max(250, Math.min(W, 560)), h = Math.round(Math.min(270, Math.max(210, w * .52))), x0 = 46, x1 = w - 16, y1 = 30, y0 = h - 40;
    const nMax = Math.max(restes(q, 0).B, restes(q, q.Vmax).A), pas = [.01, .02, .05, .1, .2, .5, 1, 2].find(p => nMax / p <= 5), top = Math.ceil(nMax / pas - 1e-9) * pas + pas * .25;
    const X = v => x0 + v / q.Vmax * (x1 - x0), Y = n => y0 - n / top * (y0 - y1), f = v => v.toFixed(1), g = [];
    for (let v = 0; v <= q.Vmax; v += 2) g.push(`<line x1="${f(X(v))}" x2="${f(X(v))}" y1="${y1}" y2="${y0}" stroke="${COUL.grille}"/>${txt(X(v), y0 + 16, fmt(v), { a: 'middle', t: 11 })}`);
    for (let k = 0; k * pas <= top; k++) g.push(`<line x1="${x0}" x2="${x1}" y1="${f(Y(k * pas))}" y2="${f(Y(k * pas))}" stroke="${COUL.grille}"/>${txt(x0 - 6, Y(k * pas) + 4, k ? fmt(k * pas, pas < .1 ? 2 : pas < 1 ? 1 : 0) : '0', { a: 'end', t: 11 })}`);
    const ligne = (P, c) => `<polyline points="${P.map(([v, n]) => `${f(X(v))},${f(Y(n))}`).join(' ')}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    const nB = restes(q, 0).B, nA = restes(q, q.Vmax).A;
    let s = g.join('') + `<path d="M${x0},${y1 - 6} V${y0} H${x1}" fill="none" stroke="#16181d" stroke-width="1.5"/>`;
    s += txt(x0 - 38, 16, 'n restante (mmol)', { t: 11.5, g: 700, c: '#16181d' }) + txt(x1, h - 6, 'V versé (mL)', { a: 'end', t: 11.5, g: 700, c: '#16181d' });
    s += `<line x1="${f(X(q.Veq))}" x2="${f(X(q.Veq))}" y1="${y1}" y2="${y0}" stroke="${COUL.constr}" stroke-width="1.6" stroke-dasharray="5 4"${q.masque ? ' visibility="hidden"' : ''}/>`;
    if (!q.masque) s += txt(X(q.Veq), y1 - 5, 'V<tspan font-size="9" dy="3">éq</tspan>', { a: 'middle', t: 12.5, g: 800, c: COUL.constr });
    s += ligne([[0, 0], [q.Veq, 0], [q.Vmax, nA]], COUL.bur) + ligne([[0, nB], [q.Veq, 0], [q.Vmax, 0]], COUL.bec);
    // nom de chaque courbe, à côté de sa partie oblique
    const mi = (v, n, dx) => [X(v) + dx, Y(n) - 6], [bx, by] = mi(q.Veq * .3, nB * .7, 6), vA = q.Veq + (q.Vmax - q.Veq) * .62, [ax, ay] = mi(vA, restes(q, vA).A, -8);
    if (V != null) {
      const R = restes(q, V);
      s += `<line x1="${f(X(V))}" x2="${f(X(V))}" y1="${y1}" y2="${y0}" stroke="#16181d" stroke-width="1.2"/>` +
        [[R.A, COUL.bur], [R.B, COUL.bec]].sort((m, n) => m[0] - n[0]).map(([n, c]) => `<circle cx="${f(X(V))}" cy="${f(Y(n))}" r="6.5" fill="${c}" stroke="#ffffff" stroke-width="2"/>`).join('');
    }
    // noms par-dessus le trait du curseur, avec un contour blanc : toujours lisibles
    s += `<g stroke="#ffffff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${txt(bx, by, q.numeros ? 'courbe 1' : plate(q.B), { t: 13.5, g: 800, c: COUL.bec }) + txt(ax, ay, q.numeros ? 'courbe 2' : plate(q.A), { a: 'end', t: 13.5, g: 800, c: COUL.bur })}</g>`;
    return TI.svg(w, h, s, q.numeros ? 'Quantités restantes des deux réactifs dans le bécher en fonction du volume versé : la courbe 1 diminue, puis reste à zéro ; la courbe 2 reste à zéro, puis augmente' : `Quantités restantes dans le bécher en fonction du volume versé : ${plate(q.B)} diminue jusqu'à V éq puis reste à zéro, ${plate(q.A)} reste à zéro puis augmente`);
  }
  const figQuantites = q => TI.fig(W => dessinQuantites(q, W));
  const curseurQuantites = q => TI.outil(zone => {
    const pas = q.Vmax / 40, A = F(q.A), B = F(q.B), n = x => `${x ? fmt(x, 3).replace(/0$/, '') : '0'}${NB}mmol`;
    zone.innerHTML = `<div class="t1-qte"><div class="t1-qte-fig"></div>
      <label class="ti-ad-curseur t1-qte-c"><span>V${NB}=${NB}<b data-a="v"></b></span><input type="range" min="0" max="${q.Vmax}" step="${pas}" value="${q.Veq * .4}" aria-label="Volume versé V, en millilitres"></label>
      <ul class="t1-qte-n"><li class="bec">${B}${NB}: <b data-a="b"></b></li><li class="bur">${A}${NB}: <b data-a="a"></b></li></ul>
      <div class="t1-qte-l" data-a="l" aria-live="polite"></div></div>`;
    const Q = k => zone.querySelector(`[data-a="${k}"]`), c = zone.querySelector('input'), d = zone.querySelector('.t1-qte-fig');
    let avant = '', W = 0;
    const figure = () => { W = Math.round(d.clientWidth); if (W) d.innerHTML = dessinQuantites(q, W, +c.value); };
    const maj = () => {
      const V = +c.value, R = restes(q, V), e = Math.abs(V - q.Veq) < pas / 2 ? 'eq' : V < q.Veq ? (V ? 'avant' : 'zero') : 'apres';
      figure();
      Q('v').textContent = `${fmt(V, 1)}${NB}mL`; Q('a').textContent = n(R.A); Q('b').textContent = n(R.B);
      if (e === avant) return;
      avant = e;
      Q('l').innerHTML = {
        zero: `<p><b>Rien n'est encore versé.</b></p><p>Il n'y a que ${B} dans le bécher.</p>`,
        avant: `<p><b>Avant l'équivalence${NB}: ${A} est limitant.</b></p><p>Chaque goutte versée est entièrement consommée. Il reste ${de(B)}.</p>`,
        eq: `<p><b>À l'équivalence${NB}: les deux réactifs sont entièrement consommés.</b></p><p>Ils ont été introduits dans les proportions stœchiométriques.</p>`,
        apres: `<p><b>Après l'équivalence${NB}: ${B} est limitant.</b></p><p>Il n'y en a plus dans le bécher${NB}: ${A} versé s'accumule.</p>`,
      }[e];
    };
    c.addEventListener('input', maj);
    if (window.ResizeObserver) new ResizeObserver(() => { if (Math.round(d.clientWidth) !== W) figure(); }).observe(d); else addEventListener('resize', figure);
    maj();
  });

  /* ---------- Tableau plus large que l'écran : bord droit estompé tant qu'il reste des colonnes à droite ---------- */
  const suite = d => d.classList.toggle('t1-suite', d.scrollWidth - d.clientWidth - d.scrollLeft > 4);
  let prevu = 0;
  const suites = () => { if (!prevu) prevu = requestAnimationFrame(() => { prevu = 0; document.querySelectorAll('.crs-defile').forEach(suite); }); };
  document.addEventListener('scroll', e => { const d = e.target; if (d.classList && d.classList.contains('crs-defile')) suite(d); }, { capture: true, passive: true });
  window.addEventListener('resize', suites);
  window.addEventListener('load', () => { suites(); new MutationObserver(suites).observe(document.body, { childList: true, subtree: true }); });
  if (document.fonts) document.fonts.ready.then(suites);

  window.T1 = { MODELES, SITUATIONS: window.OX ? LISTE() : [], construire, modele, situation, texte, COULEURS, couple, trou, etiquettes, tableau, casesJustes, relationCV, demoRelation, etablir, demi, partieRedox, partieFenetre, partieCouleur, bleu, couleurIndic, virage, fenetre, parties, complexe, figQuantites, curseurQuantites };
})();
