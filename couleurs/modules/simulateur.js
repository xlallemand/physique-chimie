/* ============================================================
   Simulateur de couleurs et cercles chromatiques (complète l'objet COU).

   COU.outil.projecteurs(zone)   trois projecteurs réglables (synthèse additive), disques à glisser
   COU.outil.filtres(zone)       lampe colorée, un ou deux filtres
   COU.outil.peintures(zone)     peintures cyan, magenta et jaune
   COU.outil.objets(zone)        huit objets sous une lampe colorée
     Plusieurs exemplaires possibles dans une page (aucun id fixe, aucun état global).
   COU.prevoir(zone, type, surReussi)   mode « Prévoir » : une situation tirée au hasard, la couleur est à
                                 trouver (questions de fabriques.js) ; surReussi() à chaque bonne réponse
   COU.cercleActif(zone, type)   cercle chromatique à toucher : 'add' ou 'sous'
   COU.boutonAide()              HTML du bouton qui ouvre les deux cercles dans une fenêtre
   ============================================================ */
(function () {
  'use strict';
  const COU = window.COU, LA = window.LA;
  const { NOM, FEM, HEX, prim, lier, somme, et, lesLum, leset, past, cal, OBJETS, adj, tirage, Q } = COU;
  const { el, monter, hasard } = LA;
  const Maj = LA.cap;

  /* ---------- petits éléments ---------- */
  // rangée de pastilles à choisir : une seule à la fois
  const puces = (nom, cle, L, val, feminin) => `<div class="cou-rang"><p class="cou-rang-t">${nom}</p><div class="cou-puces" role="group" aria-label="${nom}">${L.map(m => `<button type="button" class="cou-puce" data-c="${cle}" data-m="${m}" aria-pressed="${m === val}">${m == null ? 'aucun' : `<i style="background:${HEX[m]}"></i>${(feminin ? FEM : NOM)[m]}`}</button>`).join('')}</div></div>`;
  // figure redessinée à chaque changement et à chaque largeur
  function vue(zone, dessin) {
    let W = 0;
    const tracer = () => { const w = Math.round(zone.clientWidth); if (w) { W = w; zone.innerHTML = dessin(w); } };
    const suivre = () => { if (Math.round(zone.clientWidth) !== W) tracer(); };
    if (window.ResizeObserver) new ResizeObserver(suivre).observe(zone); else addEventListener('resize', suivre);
    tracer();
    return tracer;
  }
  const lireM = b => (b.dataset.m === 'null' ? null : +b.dataset.m);
  function brancher(zone, etat, rendre) {
    zone.addEventListener('click', ev => {
      const b = ev.target.closest('.cou-puce[data-c]');
      if (!b) return;
      etat[b.dataset.c] = lireM(b);
      zone.querySelectorAll(`.cou-puce[data-c="${b.dataset.c}"]`).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      rendre();
    });
  }
  const squelette = (zone, cmd) => {
    zone.classList.add('cou-outil');
    zone.innerHTML = `<div class="cou-vue"></div><div class="cou-cmd">${cmd}</div><div class="cou-bilan" aria-live="polite"></div>`;
    return [zone.querySelector('.cou-vue'), zone.querySelector('.cou-cmd'), zone.querySelector('.cou-bilan')];
  };

  /* ============================================================
     PROJECTEURS : intensité de chaque lumière de 0 à 100 %, disques à glisser
     ============================================================ */
  function projecteurs(zone) {
    const LUM = [1, 2, 4], depart = [[.5, .36], [.38, .64], [.62, .64]];
    const I = { 1: 100, 2: 100, 4: 0 }, garde = { 1: 100, 2: 100, 4: 100 }, H = W => Math.round(Math.min(300, Math.max(230, W * .46)));
    let P = depart.map(p => p.slice());
    const [zv, zc, zb] = squelette(zone, LUM.map(m => `<div class="cou-proj" data-p="${m}">
        <button type="button" class="cou-puce" data-on="${m}" aria-pressed="${I[m] > 0}"><i style="background:${HEX[m]}"></i>${FEM[m]}</button>
        <input type="range" min="0" max="100" step="10" value="${I[m]}" aria-label="Intensité de la lumière ${FEM[m]}, en pourcentage" style="--k:${HEX[m]}"><output>${I[m]} %</output></div>`).join('') +
      '<p class="cou-aide-l">Touche une lumière pour l\'allumer ou l\'éteindre, règle son intensité, fais glisser les disques. <button type="button" class="btn-small" data-place>Remettre les disques en place</button></p>');
    // écarts horizontaux limités sur un écran large, pour que les disques se chevauchent toujours au départ
    const discs = W => { const h = H(W), k = Math.min(1, 1.7 * h / W); return LUM.map((m, j) => ({ m, i: I[m] / 100, x: .5 + (P[j][0] - .5) * k, y: P[j][1], r: .32, k })).filter(d => d.i > 0); };
    const tracer = vue(zv, W => {
      const D = discs(W);
      return D.length ? COU.svgScene(W, D, { H: H(W), glisser: true }) : COU.svgScene(W, [], { H: H(W) });
    });
    function rendre() {
      LUM.forEach(m => {
        const d = zc.querySelector(`[data-p="${m}"]`);
        d.querySelector('[data-on]').setAttribute('aria-pressed', String(I[m] > 0));
        d.querySelector('input').value = I[m]; d.querySelector('output').textContent = I[m] + ' %';
      });
      tracer();
      const on = LUM.filter(m => I[m] > 0), plein = on.every(m => I[m] === 100), res = on.reduce((a, m) => a | m, 0);
      zb.innerHTML = !on.length ? '<p>Aucune lumière : l\'écran est <b>noir</b>.</p>'
        : on.length === 1 ? `<p>Une seule lumière : ${past(res, FEM[res])}. Allumes-en une autre.</p>`
          : plein ? `<p>${on.map(m => past(m)).join(' + ')} = ${past(res, `<b>${NOM[res]}</b>`)}</p>`
            : `<p>${on.map(m => `${NOM[m]} ${I[m]} %`).join(' + ')} = <b>${COU.nommer(I[1] / 100, I[2] / 100, I[4] / 100)}</b></p>`;
    }
    zc.addEventListener('input', ev => { const d = ev.target.closest('[data-p]'); if (!d) return; const m = +d.dataset.p; I[m] = +ev.target.value; if (I[m]) garde[m] = I[m]; rendre(); });
    zc.addEventListener('click', ev => {
      const b = ev.target.closest('[data-on]');
      if (b) { const m = +b.dataset.on; I[m] = I[m] ? 0 : garde[m]; rendre(); }
      if (ev.target.closest('[data-place]')) { P = depart.map(p => p.slice()); rendre(); }
    });
    // glisser un disque : la position suit le pointeur, dans les limites de l'écran
    const rang = c => { const W = Math.round(zv.clientWidth); return LUM.indexOf(discs(W)[+c.dataset.d].m); };
    const deplacer = (j, dx, dy) => { const W = zv.clientWidth, h = H(W), k = Math.min(1, 1.7 * h / W), lim = (v, a, b) => Math.max(a, Math.min(b, v));
      P[j] = [lim(P[j][0] + dx / W / k, .5 - .42 / k, .5 + .42 / k), lim(P[j][1] + dy / h, .1, .9)]; };
    let prise = null;
    zv.addEventListener('pointerdown', ev => {
      const c = ev.target.closest('.cou-disque');
      if (!c) return;
      ev.preventDefault();
      prise = { j: rang(c), x: ev.clientX, y: ev.clientY, id: ev.pointerId };
      try { zv.setPointerCapture(ev.pointerId); } catch (e) { /* pointeur déjà relâché */ }
    });
    zv.addEventListener('pointermove', ev => {
      if (!prise || ev.pointerId !== prise.id) return;
      deplacer(prise.j, ev.clientX - prise.x, ev.clientY - prise.y);
      prise.x = ev.clientX; prise.y = ev.clientY;
      tracer();
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => zv.addEventListener(t, () => { prise = null; }));
    // au clavier : flèches
    zv.addEventListener('keydown', ev => {
      const c = ev.target.closest('.cou-disque'), d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[ev.key];
      if (!c || !d) return;
      ev.preventDefault();
      const n = c.dataset.d;
      deplacer(rang(c), d[0], d[1]); tracer();
      zv.querySelector(`.cou-disque[data-d="${n}"]`).focus();
    });
    rendre();
  }

  /* ============================================================
     FILTRES
     ============================================================ */
  function filtres(zone) {
    const E = { src: 7, f1: 3, f2: null }, F = () => [E.f1, E.f2].filter(m => m != null), couleurs = [1, 2, 4, 6, 5, 3];
    const [zv, , zb] = squelette(zone, puces('Lumière de la lampe', 'src', [7].concat(couleurs), E.src, true) + puces('Premier filtre', 'f1', couleurs, E.f1) + puces('Second filtre', 'f2', [null].concat(couleurs), E.f2));
    const tracer = vue(zv, W => COU.svgFiltres(W, E.src, F()));
    function rendre() {
      tracer();
      let m = E.src;
      const L = F().map(f => { const a = m & ~f; m &= f; return `<p>Filtre ${past(f)} : ${a ? `absorbe ${leset(a)}` : m ? 'n\'absorbe rien' : 'ne reçoit plus de lumière'}.</p>`; });
      zb.innerHTML = L.join('') + `<p>Sur l'écran : ${past(m, `<b>${NOM[m]}</b>`)}${m ? '' : ' (aucune lumière n\'arrive)'}.</p>`;
    }
    brancher(zone, E, rendre);
    rendre();
  }

  /* ============================================================
     PEINTURES : cyan, magenta, jaune
     ============================================================ */
  const pot = m => `<svg viewBox="0 0 44 40" aria-hidden="true"><path d="M5,11 L9,37 Q22,41 35,37 L39,11 Z" fill="#c9c4b9" stroke="#55585f" stroke-width="1.5"/><ellipse cx="22" cy="11" rx="17" ry="6" fill="${HEX[m]}" stroke="#55585f" stroke-width="1.5"/><path d="M12,14 q1,12 4,12 q3,0 2,-11 z" fill="${HEX[m]}"/></svg>`;
  function peintures(zone) {
    const CMJ = [6, 5, 3], on = { 6: true, 5: false, 3: true };
    const [zv, zc, zb] = squelette(zone, `<div class="cou-rang"><p class="cou-rang-t">Peintures du mélange (à parts égales)</p><div class="cou-puces">${CMJ.map(m => `<button type="button" class="cou-puce cou-pot" data-pot="${m}" aria-pressed="${on[m]}">${pot(m)}${NOM[m]}</button>`).join('')}</div></div>
      <p class="cou-aide-l">Touche un pot pour l'ajouter au mélange ou l'enlever. Le mélange est éclairé en lumière blanche.</p>`);
    const L = () => CMJ.filter(m => on[m]), mel = () => L().reduce((a, m) => a & m, 7);
    const tracer = vue(zv, W => COU.svgSurface(W, 7, mel(), { nom: L().length ? (L().length > 1 ? 'mélange' : 'peinture') : 'feuille' }));
    function rendre() {
      zc.querySelectorAll('[data-pot]').forEach(b => b.setAttribute('aria-pressed', String(on[b.dataset.pot])));
      tracer();
      const l = L(), m = mel();
      zb.innerHTML = !l.length ? '<p>Pas de peinture : la feuille blanche diffuse toutes les lumières.</p>'
        : l.map(k => `<p>Peinture ${past(k)} : absorbe ${leset(7 - k)}.</p>`).join('') + `<p>${m ? `Il reste ${leset(m)} : le mélange est` : 'Tout est absorbé : le mélange est'} ${past(m, `<b>${NOM[m]}</b>`)}.</p>`;
    }
    zc.addEventListener('click', ev => { const b = ev.target.closest('[data-pot]'); if (b) { on[b.dataset.pot] = !on[b.dataset.pot]; rendre(); } });
    rendre();
  }

  /* ============================================================
     OBJETS ÉCLAIRÉS : l'étagère entière change de couleur avec la lampe
     ============================================================ */
  function objets(zone) {
    const E = { l: 6 };
    let x = OBJETS[3];
    const [zv, zc, zb] = squelette(zone, puces('Lumière de la lampe', 'l', [7, 1, 2, 4, 6, 5, 3], E.l, true) + `<div class="cou-rang"><p class="cou-rang-t">Objets (nom : couleur en lumière blanche)</p><div class="cou-etagere">${OBJETS.map((y, k) => `<button type="button" class="cou-obj" data-o="${k}"><span class="cou-obj-d"></span><span>${y.nom} ${adj(y, y.m)}</span></button>`).join('')}</div></div>`);
    zv.classList.add('cou-vue-2');
    zv.innerHTML = '<div></div><div></div>';
    const t1 = vue(zv.children[0], W => COU.svgScenette(W, x, E.l)), t2 = vue(zv.children[1], W => COU.svgSurface(W, E.l, x.m, { nom: x.nom }));
    function rendre() {
      t1(); t2();
      zc.querySelectorAll('.cou-obj').forEach((b, k) => { b.setAttribute('aria-pressed', String(OBJETS[k] === x)); b.firstElementChild.innerHTML = COU.svgObjet(OBJETS[k].id, OBJETS[k].m, { lampe: E.l }); });
      const res = x.m & E.l;
      zb.innerHTML = `<p>${Maj(x.le)} reçoit ${lesLum(E.l)}. ${x.f ? 'Elle' : 'Il'} ${E.l & ~x.m ? `absorbe ${leset(E.l & ~x.m)}` : 'n\'absorbe rien'} et ${res ? `diffuse ${leset(res)}` : 'ne diffuse rien'}.</p><p>Couleur perçue : ${past(res, `<b>${adj(x, res)}</b>`)}.</p>`;
    }
    brancher(zone, E, rendre);
    zc.addEventListener('click', ev => { const b = ev.target.closest('.cou-obj'); if (b) { x = OBJETS[+b.dataset.o]; rendre(); } });
    rendre();
  }

  /* ============================================================
     PRÉVOIR : une situation au hasard, la couleur est à trouver avant de la voir
     ============================================================ */
  const paires = L => L.flatMap((a, i) => L.slice(i + 1).map(b => [a, b]));
  const TIRAGES = {
    projecteurs: () => [[1, 2], [2, 4], [4, 1], [1, 2, 4], [1, 6], [2, 5], [4, 3]].map(M => () => Q.superposer(M)),
    // surtout un seul filtre rouge, vert ou bleu ; une situation sur cinq avec des filtres cyan, magenta ou jaune
    filtres: () => {
      const S = [], P = [1, 2, 4], sec = [3, 5, 6];
      P.forEach(f => { S.push([7, [f]]); sec.forEach(s => { if (s & f) S.push([s, [f]]); }); });
      S.push([hasard(P), [hasard(sec)]]);
      // écran noir : la lampe ou le premier filtre n'envoie rien que le (second) filtre transmette
      const f = LA.melanger(P);
      S.push([f[0], [f[1]]], [7, [f[1], f[2]]], [7 - f[0], [f[0]]]);
      // deux filtres secondaires, ou un sur une lampe secondaire
      LA.melanger(paires(sec).map(p => [7, LA.melanger(p)])).slice(0, 2).forEach(x => S.push(x));
      S.push(hasard([[3, [6]], [5, [3]], [6, [5]]]));
      return S.map(([s, F]) => () => Q.filtres(s, F));
    },
    peintures: () => [[6, 3], [6, 5], [5, 3], [6, 5, 3]].map(M => () => Q.peintures(M)),
    objets: () => {
      const S = OBJETS.flatMap(x => [1, 2, 4, 6, 5, 3].map(l => [x, l])), noir = S.filter(([x, l]) => !(x.m & l));
      return S.filter(s => !noir.includes(s)).concat(LA.melanger(noir).slice(0, 8)).map(([x, l]) => () => Q.objet(x, l));
    },
  };
  function prevoir(zone, type, surReussi) {
    const tirer = tirage(TIRAGES[type]());
    let n = 0, ok = 0;
    zone.classList.add('cou-outil');
    function nouvelle(defiler) {
      const q = tirer()();
      LA.questionEnCours = q;          // question en cours (utile pour vérifier l'application)
      zone.innerHTML = `<div class="cou-prev-tete"><p class="cou-rang-t">Prévois la couleur, puis vérifie</p><p class="cou-prev-s">${n ? `Du premier coup : <b>${ok} / ${n}</b>` : ''}</p></div>
        <div class="cou-prev-e">${q.enonce}${q.rais ? COU.boutonRais(q.rais) : ''}</div><div data-a="q"></div><div class="er-actions" data-a="s"></div>`;
      LA.question(zone.querySelector('[data-a="q"]'), q, { fin(p) {
        n++; if (p === 2) ok++;
        zone.querySelector('.cou-prev-s').innerHTML = `Du premier coup : <b>${ok} / ${n}</b>`;
        const s = zone.querySelector('[data-a="s"]');
        s.innerHTML = '<button type="button" class="btn-primary">Autre situation →</button>';
        s.firstChild.onclick = () => nouvelle(true);
        setTimeout(() => s.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
        if (p && surReussi) surReussi();
      } }, 'cours');
      if (defiler) {
        // évite qu'un double appui réponde à la nouvelle question
        zone.style.pointerEvents = 'none';
        setTimeout(() => { zone.style.pointerEvents = ''; }, 350);
        setTimeout(() => zone.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
      }
    }
    nouvelle();
  }

  /* ============================================================
     CERCLES CHROMATIQUES À TOUCHER, ET FENÊTRE D'AIDE
     ============================================================ */
  function phraseCercle(type, m) {
    const opp = m && m !== 7 ? `<p>Couleur complémentaire, à l'opposé : ${past(7 - m)}.</p>` : '';
    if (type === 'add') {
      if (m === 7) return `<p>${past(7)} = ${somme(7)}</p>`;
      return prim(m).length > 1 ? `<p>${past(m)} = ${somme(m)}</p>${opp}` : `<p>${past(m)} : lumière primaire.</p>${opp}`;
    }
    if (m === 0) return `<p>${past(0)} = cyan + magenta + jaune : tout est absorbé.</p>`;
    return prim(m).length > 1 ? `<p>${past(m)} : primaire. Absorbe seulement ${leset(7 - m)}.</p>${opp}`
      : `<p>${past(m)} = ${[6, 5, 3].filter(k => k & m).map(k => NOM[k]).join(' + ')}. Absorbe ${leset(7 - m)}.</p>${opp}`;
  }
  function cercleActif(zone, type) {
    zone.classList.add('cou-cercle');
    zone.innerHTML = '<div class="cou-cercle-f"></div><div class="cou-cercle-t" aria-live="polite"></div>';
    const f = zone.firstElementChild, t = f.nextElementSibling;
    let m = type === 'add' ? 3 : 2;
    const tracer = vue(f, W => COU.svgCercle(Math.min(W, 300), type, { actif: true, vif: m && m !== 7 ? m : 0 }));
    const choisir = (k, focus) => { m = k; tracer(); t.innerHTML = phraseCercle(type, m); if (focus) { const z = f.querySelector(`[data-z="${m}"]`); if (z) z.focus(); } };
    f.addEventListener('click', ev => { const z = ev.target.closest('[data-z]'); if (z) choisir(+z.dataset.z); });
    f.addEventListener('keydown', ev => { const z = ev.target.closest('[data-z]'); if (z && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); choisir(+z.dataset.z, true); } });
    choisir(m);
  }
  const TEXTES = {
    add: '<p><b>Des lumières s\'ajoutent</b> : projecteurs, écrans. Touche une couleur.</p>',
    sous: '<p><b>De la matière absorbe</b> : filtres, encres, peintures. Touche une couleur.</p>',
  };
  const boutonAide = () => '<button type="button" class="btn-small cou-aide-b"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="5.5"/><circle cx="8.5" cy="14.8" r="5.5"/><circle cx="15.5" cy="14.8" r="5.5"/></svg>Cercles chromatiques</button>';
  function ouvrirAide(bouton) {
    const d = document.createElement('dialog');
    d.className = 'la-fen cou-fen'; d.setAttribute('aria-label', 'Cercles chromatiques');
    d.innerHTML = `<div class="la-fen-corps"><button type="button" class="la-fen-x" aria-label="Fermer">✕</button><h3 class="la-fen-titre">Cercles chromatiques</h3>
      <div class="cou-onglets" role="tablist"><button type="button" role="tab" data-t="add">Additif</button><button type="button" role="tab" data-t="sous">Soustractif</button></div>
      <div data-a="t"></div><div data-a="c"></div></div>`;
    document.body.appendChild(d);
    const montrer = t => {
      d.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.t === t)));
      d.querySelector('[data-a="t"]').innerHTML = TEXTES[t];
      const z = d.querySelector('[data-a="c"]'), n = el('div');
      z.innerHTML = ''; z.appendChild(n); cercleActif(n, t);
    };
    d.addEventListener('close', () => { d.remove(); bouton.focus(); });
    d.addEventListener('click', e => {
      if (e.target === d || e.target.closest('.la-fen-x')) { d.close(); return; }
      const b = e.target.closest('[data-t]');
      if (b) montrer(b.dataset.t);
    });
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    montrer('add');
  }
  document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('.cou-aide-b'); if (b) ouvrirAide(b); });

  Object.assign(COU, { outil: { projecteurs, filtres, peintures, objets }, prevoir, cercleActif, boutonAide });
})();
