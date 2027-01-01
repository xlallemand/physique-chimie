/* ============================================================
   Simulateur « Répéter une mesure » : application d'un seul écran, commune aux quatre applications
   « Incertitudes de mesure » (2de, 1re spé, Tle spé, STI2D), qui l'ouvrent dans une nouvelle fenêtre (page ↗).
   Écriture des nombres et outils de dessin : incertitudes-TSpe/modules/inc.js. Styles : rm.css.

   Chaque mesure est tirée au hasard (loi normale). On suit deux incertitudes-types :
     u(x), celle d'UNE mesure       = écart-type de la série : ne change presque pas quand n augmente (en bleu) ;
     u(x̄), celle de la MOYENNE     = écart-type / √n : diminue quand n augmente (en noir).
   On les voit à trois endroits, toujours avec les mêmes couleurs :
     - sous l'histogramme, deux barres de 2 u de chaque côté de la moyenne ;
     - dans les deux cases de valeurs ;
     - sur le graphique de leur évolution avec le nombre de mesures.
   L'axe des abscisses de l'histogramme est le même pour tous les protocoles d'une grandeur ;
   la largeur des colonnes, elle, s'adapte à la dispersion de chaque protocole.
   Onglets : Défis (pendule et volume) ; Libre (grandeur au choix).
   ============================================================ */
(function () {
  'use strict';
  const { fmt, cs, txt, svgTxt, fl, f1, COUL, ENCRE, ENCRE2 } = window.INC;
  const P95 = '95 %', N_MIN = 5, N_MAX = 5000;     // barres et courbes à partir de 5 mesures ; 5 000 mesures au plus

  /* ---------- Grandeurs et protocoles ----------
     min, max, dx : axe des abscisses (le même pour tous les protocoles) ; dec : décimales des graduations ;
     prot : nom, court (bouton), s (écart-type d'une mesure), dec (décimales d'une mesure), cl (largeurs de colonne possibles, de la plus fine à la plus large) */
  const SITU = [
    { id: 'pendule', nom: 'Période d\'un pendule', court: 'Période', gr: 'T', moy: 'T̄', unite: 's', ref: 1.42, min: 1.1, max: 1.74, dx: .1, dec: 1, biais: .06, nb: 'Chronomètre mal réglé',
      prot: [{ nom: 'chronomètre à la main, 1 oscillation', court: '1 oscillation', s: .1, dec: 2, cl: [.02] }, { nom: 'chronomètre à la main, 10 oscillations puis ÷ 10', court: '10 oscillations', s: .02, dec: 3, cl: [.005, .01] }, { nom: 'capteur électronique', court: 'Capteur', s: .008, dec: 3, cl: [.002, .004] }] },
    { id: 'volume', nom: 'Volume prélevé', court: 'Volume', gr: 'V', moy: 'V̄', unite: 'mL', ref: 50, min: 44, max: 56, dx: 1, dec: 0, biais: 1.4, nb: 'Lecture toujours au-dessus du trait',
      prot: [{ nom: 'bécher', court: 'Bécher', s: 1.8, dec: 1, cl: [.4] }, { nom: 'éprouvette graduée', court: 'Éprouvette', s: .6, dec: 1, cl: [.2] }, { nom: 'pipette jaugée', court: 'Pipette', s: .15, dec: 2, cl: [.05, .1] }] },
    { id: 'son', nom: 'Célérité (vitesse) du son à 15\u00A0°C', court: 'Célérité du son', gr: 'v', moy: 'v̄', unite: 'm·s<sup>−1</sup>', ref: 340, min: 300, max: 380, dx: 10, dec: 0, biais: 14, nb: 'Distance entre les micros mal mesurée',
      prot: [{ nom: 'micros distants de 0,50\u00A0m', court: '0,50\u00A0m', s: 11, dec: 0, cl: [2.5] }, { nom: 'micros distants de 1,50\u00A0m', court: '1,50\u00A0m', s: 3.8, dec: 0, cl: [1, 2] }] },
  ];
  const BECHER = SITU[1].prot[0].s, PIPETTE = SITU[1].prot[2].s, RAPPORT = Math.round(BECHER / PIPETTE);

  /* ---------- Défis ----------
     S (grandeur), p (protocole de départ), bloque (protocole imposé), biais (case cochée au départ), cible { v, nom } (trait sur le graphique d'évolution),
     ok(e, st), trop(e, st) (message quand on a dépassé le but), fin (ce qu'il faut retenir) */
  const DEFIS = [
    { t: 'Mesure 5 fois la période du pendule. Trouves-tu toujours la même valeur ?', S: 0, p: 0, ok: e => e.n >= 5, fin: 'Les valeurs sont différentes alors que le pendule n\'a pas changé : c\'est la <b>variabilité</b> de la mesure.' },
    { t: 'Garde ce protocole : chronomètre à la main, 1 oscillation. Fais 1 000 mesures et regarde la forme de l\'histogramme.', S: 0, p: 0, bloque: true, ok: e => e.n >= 1000, fin: 'L\'histogramme prend la forme d\'une cloche : beaucoup de mesures sont proches de la moyenne, peu en sont loin.' },
    { t: 'Change de protocole pour obtenir u(T), l\'incertitude-type d\'une mesure, inférieure à 0,03\u00A0s, avec au moins 20 mesures.', S: 0, p: 0, ok: (e, st) => e.n >= 20 && st.s < .03, fin: 'Le protocole et l\'instrument changent la dispersion : les mesures sont plus resserrées, u(T) est plus petite.' },
    { t: 'Garde ce protocole : 1 oscillation. Obtiens quand même une incertitude-type de la moyenne, u(T̄), inférieure à 0,012\u00A0s.', S: 0, p: 0, bloque: true, ok: (e, st) => e.n >= 20 && st.u < .012, fin: 'Compare les deux courbes. Plus on fait de mesures, plus u(T̄) diminue : la moyenne est plus précise. u(T), elle, ne change presque pas : une mesure seule reste aussi dispersée.' },
    { t: `Une <b>seule</b> mesure à la pipette jaugée a une incertitude-type u(V) = ${fmt(PIPETTE)}\u00A0mL. Combien de mesures <b>au bécher</b> faut-il faire pour que leur <b>moyenne</b> soit aussi précise ? Obtiens u(V̄) = ${fmt(PIPETTE)}\u00A0mL.`,
      S: 1, p: 0, bloque: true, cible: { v: PIPETTE, nom: 'une mesure à la pipette' },
      ok: (e, st) => e.n >= 20 && cs(st.u, 2) === cs(PIPETTE, 2),
      trop: (e, st) => e.n >= 20 && st.u < PIPETTE && cs(st.u, 2) !== cs(PIPETTE, 2) ? `Trop de mesures : avec n = ${fmt(e.n)}, la moyenne est déjà plus précise qu'une mesure à la pipette. Efface les mesures et recommence avec moins.` : '',
      fin: e => `Il t'a fallu ${e.n} mesures au bécher pour égaler <b>une seule</b> mesure à la pipette jaugée ! Au bécher, u(V) est ${RAPPORT} fois plus grande : il faut environ ${RAPPORT}<sup>2</sup> = ${RAPPORT * RAPPORT} mesures, car √${RAPPORT * RAPPORT} = ${RAPPORT}.` },
    { t: 'Coche « Chronomètre mal réglé ». Obtiens une valeur de référence <b>en dehors</b> de la barre de la moyenne, avec au moins 20 mesures.', S: 0, p: 1, ok: (e, st) => e.biais && e.n >= 20 && dehors(st), fin: 'Les mesures sont resserrées, mais toutes décalées : la moyenne n\'est pas compatible avec la valeur de référence. Faire plus de mesures n\'y change rien.' },
    { t: 'Répare le chronomètre (décoche la case). Obtiens une moyenne compatible avec la valeur de référence, avec u(T̄) inférieure à 0,005\u00A0s.', S: 0, p: 1, biais: true, ok: (e, st) => !e.biais && st.u < .005 && !dehors(st), fin: 'La barre de la moyenne est courte et contient la valeur de référence : moyenne précise et compatible avec la valeur de référence.' },
  ];
  const dehors = st => Math.abs(st.moy - SITU[0].ref) > 2 * st.u;

  /* ---------- Outils ---------- */
  // tirage selon la loi normale centrée réduite
  function gauss() { let a = 0; while (!a) a = Math.random(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * Math.random()); }
  // texte SVG avec un contour blanc : il reste lisible au-dessus d'un trait
  const halo = (x, y, t, o) => txt(x, y, t, o).replace('<text ', '<text paint-order="stroke" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" ');
  // graduation « ronde » qui donne au plus nb intervalles
  function pasRond(etendue, nb) { const b = etendue / nb, p = Math.pow(10, Math.floor(Math.log10(b) + 1e-9)); return [1, 2, 5, 10].map(m => m * p).find(x => x >= b * (1 - 1e-9)); }

  /* ============================================================
     ÉTAT
     ============================================================ */
  const CLE = 'repeter-mesure-defis';
  let faits = [];
  try { const v = JSON.parse(localStorage.getItem(CLE)); if (Array.isArray(v)) faits = v; } catch (err) { /* stockage indisponible */ }
  // L : mesures ; U : écart-type après chaque mesure (évolution) ; som, sc : somme et somme des carrés des écarts (calcul au fil des mesures)
  const e = { S: SITU[0], p: 0, biais: false, L: [], U: [], n: 0, moy: 0, sc: 0, st: null, defi: 0, mode: 'defis', gagne: false };

  /* ---------- Page ---------- */
  const zone = document.getElementById('zone');
  zone.innerHTML = `<div class="rm-sim">
    <section class="er-card rm-scene" aria-label="Mesures">
      <div class="rm-histo" data-a="histo"></div>
      <div class="rm-valeurs" data-a="val"></div>
    </section>
    <section class="er-card rm-boutons" aria-label="Mesurer">
      <div class="rm-msg" data-a="msg" aria-live="polite"></div>
      <div class="rm-b"><button type="button" class="btn-primary" data-n="1">1 mesure</button><button type="button" class="btn-primary" data-n="10">+ 10</button><button type="button" class="btn-primary" data-n="100">+ 100</button>
        <button type="button" class="btn-secondary" data-a="vider" aria-label="Effacer les mesures"><span aria-hidden="true">↺</span><span class="rm-long">Effacer les mesures</span></button></div>
    </section>
    <aside class="er-card rm-reglages" aria-label="Réglages">
      <div class="rm-onglets" role="tablist"><button type="button" role="tab" data-o="defis">Défis</button><button type="button" role="tab" data-o="libre">Libre</button></div>
      <div class="rm-bande" data-a="defi"></div>
      <div class="rm-bloc" data-a="grandeur"><span class="rm-lab">Grandeur mesurée</span><div class="rm-seg">${SITU.map(s => `<button type="button" data-g="${s.id}" aria-label="${s.nom}">${s.court}</button>`).join('')}</div></div>
      <div class="rm-bloc"><span class="rm-lab" data-a="titreProt"></span><div class="rm-seg" data-a="prot"></div>
        <label class="rm-cocher"><input type="checkbox" data-a="biais"><span data-a="nb"></span></label></div>
    </aside>
    <section class="er-card rm-evolution" aria-label="Évolution des incertitudes-types">
      <h2 class="rm-titre">Incertitude-type et nombre de mesures</h2>
      <p class="rm-cible" data-a="cible"></p>
      <div class="rm-evol" data-a="evol"></div>
    </section>
  </div>`;
  const $ = a => zone.querySelector(`[data-a="${a}"]`);
  const message = (h, cls) => { $('msg').innerHTML = h ? `<div class="${cls} rm-msg-in">${h}</div>` : ''; };

  /* ============================================================
     DÉFIS ET RÉGLAGES
     ============================================================ */
  const enDefi = () => (e.mode === 'defis' ? DEFIS[e.defi] : null);
  function bande() {
    $('defi').innerHTML = e.mode === 'libre' ? '<p><b>Mode libre.</b> Choisis une grandeur, un protocole, puis mesure.</p>'
      : `<div class="rm-puces" role="group" aria-label="Défis">${DEFIS.map((d, i) => { const f = faits.includes(i); return `<button type="button" class="rm-puce${f ? ' fait' : ''}" data-d="${i}" aria-pressed="${i === e.defi}" aria-label="Défi ${i + 1}${f ? ', réussi' : ''}">${i + 1}</button>`; }).join('')}</div><p>${DEFIS[e.defi].t}</p>`;
    zone.querySelectorAll('[data-d]').forEach(b => { b.onclick = () => defi(+b.dataset.d); });
  }
  function defi(i) {
    const d = DEFIS[i];
    e.defi = i; e.S = SITU[d.S]; e.p = d.p; e.biais = !!d.biais;
    vider(); bande(); reglages();
  }
  function onglet(id) {
    if (id === e.mode) return;
    e.mode = id;
    if (id === 'defis') defi(e.defi); else { e.gagne = false; message(''); bande(); reglages(); dessiner(); }
  }
  function reglages() {
    const d = enDefi(), bloque = !!(d && d.bloque);
    zone.querySelectorAll('[data-o]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.o === e.mode)));
    $('grandeur').hidden = !!d;
    zone.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.g === e.S.id)));
    $('titreProt').innerHTML = `${e.S.id === 'volume' ? 'Instrument' : 'Protocole'} : <b>${e.S.prot[e.p].nom}</b>`;
    $('prot').style.gridTemplateColumns = `repeat(${e.S.prot.length}, minmax(0, 1fr))`;
    // but du défi : nom du trait en pointillés du graphique d'évolution
    $('cible').hidden = !(d && d.cible); $('cible').textContent = d && d.cible ? `${d.cible.nom} : ${fmt(d.cible.v)}\u00A0${e.S.unite}` : '';
    $('prot').innerHTML = e.S.prot.map((p, i) => `<button type="button" data-p="${i}" aria-pressed="${i === e.p}"${bloque && i !== e.p ? ' disabled' : ''} aria-label="${p.nom}">${p.court}</button>`).join('');
    zone.querySelectorAll('[data-p]').forEach(b => { b.onclick = () => { if (e.p === +b.dataset.p) return; e.p = +b.dataset.p; vider(); reglages(); }; });
    // la case « appareil mal réglé » ne sert pas au défi du volume
    $('biais').checked = e.biais; $('nb').textContent = e.S.nb; $('biais').parentNode.hidden = !!(d && d.S === 1);
  }

  /* ============================================================
     MESURER
     ============================================================ */
  function vider() { e.L = []; e.U = []; e.n = 0; e.moy = 0; e.sc = 0; e.st = null; e.gagne = false; message(''); dessiner(); }
  function mesurer(k) {
    const S = e.S, s = S.prot[e.p].s, mu = S.ref + (e.biais ? S.biais : 0), marge = (S.max - S.min) * 1e-6;
    for (let i = 0; i < k && e.n < N_MAX; i++) {
      const v = Math.min(S.max - marge, Math.max(S.min + marge, mu + s * gauss())), d = v - e.moy;
      e.L.push(v); e.n++; e.moy += d / e.n; e.sc += d * (v - e.moy);          // moyenne et écart-type mis à jour à chaque mesure
      e.U.push(e.n > 1 ? Math.sqrt(e.sc / (e.n - 1)) : 0);
    }
    if (e.n > 1) { const u = e.U[e.n - 1]; e.st = { moy: e.moy, s: u, u: u / Math.sqrt(e.n) }; }
    dessiner(); verifier();
  }
  function verifier() {
    const d = enDefi();
    if (!d || e.gagne || !e.st) { if (!d && e.n >= N_MAX) message(`${fmt(N_MAX)} mesures : c'est le maximum.`, 'callout-accent'); return; }
    if (!d.ok(e, e.st)) { const t = d.trop && d.trop(e, e.st); message(t || '', 'callout-danger'); return; }
    e.gagne = true;
    if (!faits.includes(e.defi)) faits.push(e.defi);
    try { localStorage.setItem(CLE, JSON.stringify(faits)); } catch (err) { /* stockage indisponible */ }
    const tous = DEFIS.every((x, i) => faits.includes(i)), suiv = e.defi < DEFIS.length - 1 ? e.defi + 1 : DEFIS.findIndex((x, i) => !faits.includes(i));
    bande();
    message(`<b class="er-ok">Réussi !</b> ${typeof d.fin === 'function' ? d.fin(e) : d.fin} ${tous ? '<b>Tous les défis sont réussis.</b>' : ''}${suiv >= 0 && !(tous && e.defi === DEFIS.length - 1) ? ` <button type="button" class="btn-small" data-suiv>Défi ${suiv + 1} →</button>` : ''}`, 'callout-success');
    const b = zone.querySelector('[data-suiv]');
    // le texte du nouveau défi est en haut de la page : on l'y ramène (téléphone)
    if (b) b.onclick = () => { defi(suiv); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  }

  /* ============================================================
     FIGURES
     ============================================================ */
  const poser = (c, W, H, h, aria) => { c.innerHTML = `<svg viewBox="0 0 ${f1(W)} ${f1(H)}" role="img" aria-label="${aria}">${h}</svg>`; };
  // taille d'une figure dans son repère (dessinée agrandie en projection, assets/projection.js)
  const taille = c => { const k = window.PROJ ? PROJ.k() : 1; return { k, W: Math.max(240, c.clientWidth / k), H: Math.max(120, c.clientHeight / k) }; };
  const pret = () => e.st && e.n >= N_MIN;

  /* ---------- Histogramme, puis les deux barres sous l'axe ---------- */
  function histogramme() {
    const c = $('histo'), { k, W, H } = taille(c), S = e.S, P = S.prot[e.p], g = 34, d = 14, base = H - 84, haut = 34, L = W - g - d, X = v => g + (v - S.min) / (S.max - S.min) * L;
    // colonnes : la largeur la plus fine qui reste visible à l'écran
    const cl = P.cl.find(x => x / (S.max - S.min) * L * k >= 2.4) || P.cl[P.cl.length - 1], nc = Math.round((S.max - S.min) / cl), eff = Array(nc).fill(0), lc = L / nc, fin = lc * k < 7;
    e.L.forEach(v => { eff[Math.min(nc - 1, Math.max(0, Math.floor((v - S.min) / cl + 1e-9)))]++; });
    const max = Math.max(5, ...eff), sy = Math.max(1, pasRond(max, 5)), Y = v => base - v / max * (base - haut);
    let h = '';
    for (let v = 0; v <= max; v += sy) h += `<line x1="${g}" y1="${f1(Y(v))}" x2="${f1(W - d)}" y2="${f1(Y(v))}" stroke="${COUL.grille}"/>` + txt(g - 6, Y(v) + 4, fmt(v), { t: 11, a: 'end' });
    // colonnes très fines : pleines et sans contour, sinon on ne verrait que les contours
    const r2 = v => Math.round(v * 100) / 100;
    eff.forEach((n, i) => { if (n) h += fin ? `<rect x="${r2(g + i * lc)}" y="${f1(Y(n))}" width="${r2(lc * .86)}" height="${f1(base - Y(n))}" fill="${COUL.x}"/>` : `<rect x="${f1(g + i * lc + .5)}" y="${f1(Y(n))}" width="${f1(lc - 1)}" height="${f1(base - Y(n))}" fill="${COUL.bande}" stroke="${COUL.x}" stroke-width="1.2"/>`; });
    // axe des abscisses : toujours le même pour une grandeur
    h += fl(g, base, W - 2, base, ENCRE, { ep: 1.5 });
    const nx = Math.round((S.max - S.min) / S.dx + 1e-9), saut = Math.ceil(34 / (L * S.dx / (S.max - S.min)));
    for (let i = 0; i <= nx; i++) { const x = X(S.min + i * S.dx), gros = i % saut === 0; h += `<line x1="${f1(x)}" y1="${f1(base)}" x2="${f1(x)}" y2="${f1(base + (gros ? 6 : 4))}" stroke="${ENCRE}" stroke-width="1.3"/>`; if (gros) h += txt(x, base + 18, fmt(S.min + i * S.dx, S.dec), { t: 12, a: 'middle' }); }
    h += txt(4, 13, 'Nombre de mesures', { t: 12, g: 700 }) + txt(W - 2, base + 32, svgTxt(`${S.gr} (${S.unite})`, 12), { t: 12, g: 700, a: 'end' });
    // valeur de référence : trait interrompu sur les nombres de l'axe, puis prolongé jusqu'aux deux barres
    const xRef = f1(X(S.ref));
    h += `<path d="M${xRef},18 V${f1(base)}${pret() ? ` M${xRef},${f1(base + 24)} V${f1(H - 2)}` : ''}" fill="none" stroke="${COUL.ref}" stroke-width="2.2" stroke-dasharray="6 4"/>` + halo(X(S.ref) + 6, 22, svgTxt(`${S.gr}<sub>ref</sub>`, 13), { t: 13, g: 800, c: COUL.ref });
    // dernière mesure : seulement quand on mesure une par une (sinon on la prendrait pour la moyenne)
    if (e.n && e.n < N_MIN) h += `<circle cx="${f1(X(e.L[e.n - 1]))}" cy="${f1(base)}" r="4.5" fill="${COUL.x}"/>`;
    if (pret()) {
      // 2 u de chaque côté de la moyenne : une mesure (bleu), la moyenne (noir)
      const barres = [[base + 43, e.st.s, 'une mesure', S.gr, COUL.x, COUL.bande], [base + 71, e.st.u, 'la moyenne', S.moy, ENCRE, '#c9cacd']].map(([y, u, nom, gr, coul, fond]) => {
        // légende à droite de la barre, sans toucher le trait de la valeur de référence
        const b = Math.min(W - 2, X(e.st.moy + 2 * u)), xr = X(S.ref), t = `2 u(${gr}) de chaque côté`, lt = t.length * 6.2;
        let x = b + 8; if (xr > b - 2 && xr < x + (W - b > lt + 10 ? lt : 40)) x = xr + 8;
        return { y, u, nom, gr, coul, fond, b, t, x, tient: W - x > lt + 2 };
      });
      // même écriture sur les deux barres : en entier seulement si les deux tiennent
      const entier = barres.every(x => x.tient);
      barres.forEach(({ y, u, nom, gr, coul, fond, b, t, x }) => {
        const m = X(e.st.moy), a = Math.max(2, X(e.st.moy - 2 * u)), court = b - a < 12;
        h += `<rect x="${f1(a)}" y="${f1(y - 9)}" width="${f1(Math.max(1.5, b - a))}" height="18" fill="${fond}"/><path d="M${f1(a)},${f1(y - 9)} v18 M${f1(b)},${f1(y - 9)} v18${court ? '' : ` M${f1(a)},${f1(y)} H${f1(b)}`}" stroke="${coul}" stroke-width="2" fill="none"/>${court ? '' : `<circle cx="${f1(m)}" cy="${f1(y)}" r="4" fill="${coul}"/>`}`;
        h += halo(4, y + 4, nom, { t: 12, g: 800, c: coul });
        h += halo(x, y + 4, entier ? t : `2 u(${gr})`, { t: 12, g: 700, c: coul });
      });
    }
    poser(c, W, H, h, `Histogramme de ${fmt(e.n)} mesures${pret() ? `. Une mesure : 2 u(${S.gr}) de chaque côté de la moyenne ; la moyenne : 2 u(${S.moy}) de chaque côté` : ''}`);
  }

  /* ---------- Évolution des deux incertitudes-types avec n ---------- */
  function evolution() {
    const c = $('evol'), { W, H } = taille(c), S = e.S, s0 = S.prot[e.p].s, d = enDefi(), g = 40, dr = 12, haut = 24, base = H - 34;
    const N = [20, 50, 100, 200, 500, 1000, 2000, 5000].find(x => x >= e.n * 1.02) || N_MAX, uMax = s0 * 1.5, X = n => g + n / N * (W - g - dr), Y = u => Math.max(haut - 6, base - u / uMax * (base - haut));
    const py = pasRond(uMax, Math.min(6, Math.max(2, Math.floor((base - haut) / 34)))), dec = Math.max(0, -Math.floor(Math.log10(py) + 1e-9)), px = N / (N === 20 || N === 200 || N === 2000 ? 4 : 5);
    let h = '';
    for (let i = 0; i * py <= uMax * 1.0001; i++) h += `<line x1="${g}" y1="${f1(Y(i * py))}" x2="${f1(W - dr)}" y2="${f1(Y(i * py))}" stroke="${COUL.grille}"/>` + txt(g - 6, Y(i * py) + 4, fmt(i * py, i ? dec : 0), { t: 11, a: 'end' });
    for (let n = px; n <= N; n += px) h += `<line x1="${f1(X(n))}" y1="${f1(base)}" x2="${f1(X(n))}" y2="${f1(base + 5)}" stroke="${ENCRE}" stroke-width="1.2"/>` + txt(X(n), base + 17, fmt(n), { t: 11, a: n === N ? 'end' : 'middle' });
    h += fl(g, base, W - 2, base, ENCRE, { ep: 1.4 }) + fl(g, base, g, haut - 16, ENCRE, { ep: 1.4 });
    h += halo(g + 8, 12, svgTxt(`u (${S.unite})`, 12), { t: 12, g: 700 }) + txt(W - 2, H - 3, 'nombre de mesures n', { t: 12, g: 700, a: 'end' });
    // but du défi : l'incertitude-type à atteindre
    if (d && d.cible) h += `<line x1="${g}" y1="${f1(Y(d.cible.v))}" x2="${f1(W - dr)}" y2="${f1(Y(d.cible.v))}" stroke="${COUL.ref}" stroke-width="2" stroke-dasharray="6 4"/>`;
    if (pret()) {
      // au plus 240 points par courbe
      const pas = Math.max(1, Math.floor(e.n / 240)), I = [];
      for (let n = N_MIN; n < e.n; n += pas) I.push(n);
      I.push(e.n);
      const courbe = (f, coul) => `<path d="${I.map((n, i) => `${i ? 'L' : 'M'}${f1(X(n))},${f1(Y(f(n)))}`).join(' ')}" fill="none" stroke="${coul}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${f1(X(e.n))}" cy="${f1(Y(f(e.n)))}" r="4.5" fill="${coul}" stroke="#ffffff" stroke-width="1.5"/>`;
      const u1 = n => e.U[n - 1], u2 = n => e.U[n - 1] / Math.sqrt(n);
      h += courbe(u1, COUL.x) + courbe(u2, ENCRE);
      // noms des courbes, au bout de chacune : à droite s'il y a la place, sinon alignés sur la fin ; jamais sur l'axe
      const xe = X(e.n), droite = W - xe > 118, xt = droite ? xe + 9 : W - dr, a = droite ? 'start' : 'end', dy = u => (droite && Y(u) < base - 16 ? 4 : -10);
      h += halo(xt, Y(u1(e.n)) + dy(u1(e.n)), `une mesure : u(${S.gr})`, { t: 12, g: 800, c: COUL.xTexte, a }) + halo(xt, Y(u2(e.n)) + dy(u2(e.n)), `la moyenne : u(${S.moy})`, { t: 12, g: 800, c: ENCRE, a });
    } else h += halo((g + W - dr) / 2, (haut + base) / 2, 'Les courbes apparaissent à partir de 5 mesures.', { t: 12, g: 600, c: ENCRE2, a: 'middle' });
    poser(c, W, H, h, pret() ? `Évolution avec le nombre de mesures : u(${S.gr}) d'une mesure reste proche de ${cs(e.st.s, 2)} ; u(${S.moy}) de la moyenne diminue jusqu'à ${cs(e.st.u, 2)}` : 'Évolution des incertitudes-types avec le nombre de mesures : aucune courbe pour l\'instant');
  }

  /* ---------- Valeurs ---------- */
  function valeurs() {
    const S = e.S, P = S.prot[e.p], u = S.unite, r = pret() ? Math.sqrt(e.n) : 0;
    // moyenne écrite avec la même dernière décimale que son incertitude-type (2 chiffres significatifs)
    $('val').innerHTML = `<div class="rm-val"><span>n = <b>${fmt(e.n)}</b></span>${!e.n ? '<span>aucune mesure</span>' : pret() ? `<span>moyenne ${S.moy} = <b>${window.INC.ecrireX(e.st.moy, e.st.u)}\u00A0${u}</b></span>` : `<span>dernière mesure : <b>${fmt(e.L[e.n - 1], P.dec)}\u00A0${u}</b></span>`}</div>
      <div class="rm-val rm-u1"><span class="rm-nom">Une mesure (écart-type)</span><span class="rm-gros">u(${S.gr}) = ${pret() ? `<b>${cs(e.st.s, 2)}\u00A0${u}</b>` : '…'}</span><small>${pret() ? 'ne change presque pas avec n' : 'à partir de 5 mesures'}</small></div>
      <div class="rm-val rm-u2"><span class="rm-nom">La moyenne des n mesures</span><span class="rm-gros">u(${S.moy}) = ${pret() ? `<b>${cs(e.st.u, 2)}\u00A0${u}</b>` : '…'}</span><small>${pret() ? `√n, soit ${fmt(+r.toPrecision(r < 10 ? 2 : 3))} fois plus petite` : 'à partir de 5 mesures'}</small></div>
      <p class="rm-legende">${pret() ? `Barre bleue : environ ${P95} des mesures. Barre noire : environ ${P95} des moyennes, si on refaisait toute la série.` : 'Les barres apparaissent sous l\'histogramme à partir de 5 mesures.'}</p>`;
  }
  function dessiner() { valeurs(); histogramme(); evolution(); zone.querySelectorAll('[data-n]').forEach(b => { b.disabled = e.n >= N_MAX; }); }

  /* ---------- Commandes ---------- */
  zone.querySelectorAll('[data-n]').forEach(b => { b.onclick = () => mesurer(+b.dataset.n); });
  zone.querySelectorAll('[data-g]').forEach(b => { b.onclick = () => { if (b.dataset.g === e.S.id) return; e.S = SITU.find(s => s.id === b.dataset.g); e.p = 0; e.biais = false; vider(); reglages(); }; });
  zone.querySelectorAll('[data-o]').forEach(b => { b.onclick = () => onglet(b.dataset.o); });
  $('vider').onclick = vider;
  $('biais').onchange = () => { e.biais = $('biais').checked; vider(); };
  const figures = () => { histogramme(); evolution(); };
  if (window.ResizeObserver) { const o = new ResizeObserver(figures); o.observe($('histo')); o.observe($('evol')); } else addEventListener('resize', figures);
  const premier = DEFIS.findIndex((d, i) => !faits.includes(i));
  defi(premier < 0 ? 0 : premier);
})();
