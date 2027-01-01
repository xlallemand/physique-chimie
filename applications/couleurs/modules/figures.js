/* ============================================================
   Figures SVG de l'application « Couleurs » (complète l'objet COU).
   Chaque fonction renvoie un <svg> dessiné pour la largeur W ; LA.fig(W => …) la place
   dans une page à la largeur disponible. Les masques m (0 à 7) sont ceux de cou.js.

   COU.svgCercle(W, type, o)     « cercle chromatique » : trois disques qui se chevauchent
                                 type 'add' (rouge, vert, bleu) ou 'sous' (cyan, magenta, jaune) ;
                                 o.actif : zones à toucher (data-z), o.vif : masque entouré avec son opposé
   COU.svgScene(W, discs, o)     projecteurs sur un écran blanc, dans une salle sombre
                                 discs [{ x, y, r (0 à 1), m, c (couleur) }] ; o.cache : zones communes « ? » ;
                                 o.H hauteur, o.noms (défaut : oui)
   COU.svgFiltres(W, src, F, o)  lumière src qui traverse les filtres F ; o.cache : résultat caché
   COU.svgSurface(W, src, m, o)  lumière src sur une surface opaque de couleur m : absorption, diffusion ; o.cache
   COU.svgObjet(id, m, o)        objet (boîte 100 × 100) dont la couleur est m éclairé par la lumière o.lampe (7)
   COU.svgScenette(W, x, lampe, o)  objet x sous une lampe colorée ; o.cache : couleur cachée
   COU.svgBlanche(W)             lumière blanche = rouge + vert + bleu, vers les trois types de cônes de l'œil
   COU.svgPhenomenes(W, type)    'absorption' | 'diffusion' | 'transmission'
   ============================================================ */
(function () {
  'use strict';
  const COU = window.COU, { txt, fl, f1 } = window.LA;
  const { NOM, FEM, HEX, RAYON, TEXTE, prim, PRIMAIRES } = COU;
  const NUIT = '#1b1d23', NUIT2 = '#2b2e37', CLAIR = '#f3f1ec', GRIS = '#b9bcc4', LETTRE = { 1: 'R', 2: 'V', 4: 'B' };
  let nId = 0;
  const T = (x, y, t, o) => txt(x, y, t, Object.assign({ a: 'middle', c: CLAIR, t: 12, g: 700 }, o));
  const svg = (W, H, s, aria, fond) => `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="cou-svg" role="img" aria-label="${aria}">${fond === null ? '' : `<rect width="${W}" height="${H}" rx="14" fill="${fond || NUIT}"/>`}${s}</svg>`;
  // hachures d'un résultat caché
  const hachures = id => `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#6a6d76"/><rect width="4" height="8" fill="#7c808a"/></pattern>`;

  /* ---------- Cercles chromatiques : trois disques qui se chevauchent ----------
     Même orientation que celui de terminale : rouge en haut pour l'additif. Dans les deux cas, deux
     couleurs complémentaires sont de part et d'autre du centre. */
  const DISQUES = {
    add: [[1, -90], [2, 150], [4, 30]],
    sous: [[6, -90], [5, 150], [3, 30]],
  };
  function svgCercle(W, type, o) {
    o = o || {};
    const S = Math.min(W, o.max || 300), r = S * .27, d = r * .58, cx = S / 2, cy = S / 2 + S * .035;
    const D = DISQUES[type], rad = a => a * Math.PI / 180, id = 'cc' + (++nId) + '-', op = (a, b) => (type === 'add' ? a | b : a & b);
    const ctr = (a, t) => [cx + t * Math.cos(rad(a)), cy + t * Math.sin(rad(a))];
    const cercle = ([, a], attr) => { const [x, y] = ctr(a, d); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" ${attr}/>`; };
    const att = m => (o.actif ? ` data-z="${m}" class="cou-zone" tabindex="0" role="button" aria-label="${NOM[m]}"` : '');
    let s = '<defs>' + D.map((k, i) => `<clipPath id="${id}${i}">${cercle(k, '')}</clipPath>`).join('') + '</defs>';
    D.forEach(k => { s += `<g${att(k[0])}>${cercle(k, `fill="${HEX[k[0]]}"`)}</g>`; });
    const Z = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => {
      const m = op(D[i][0], D[j][0]);
      s += `<g${att(m)}><g clip-path="url(#${id}${i})">${cercle(D[j], `fill="${HEX[m]}"`)}</g></g>`;
      const k = [0, 1, 2].find(n => n !== i && n !== j);           // la zone est à l'opposé du troisième disque
      return [m, D[k][1] + 180];
    });
    const centre = type === 'add' ? 7 : 0;
    s += `<g${att(centre)}><g clip-path="url(#${id}0)"><g clip-path="url(#${id}1)">${cercle(D[2], `fill="${HEX[centre]}"`)}</g></g></g>`;
    D.forEach(k => { s += cercle(k, 'fill="none" stroke="#55585f" stroke-width="1" pointer-events="none"'); });
    // deux couleurs complémentaires reliées par le centre
    if (o.vif) {
      const pos = m => { const k = D.find(x => x[0] === m), z = Z.find(x => x[0] === m); return k ? [k[1], S * .47] : z ? [z[1], S * .4] : null; };
      const A = pos(o.vif), B = pos(7 - o.vif);
      if (A && B) {
        const [xa, ya] = ctr(A[0], A[1]), [xb, yb] = ctr(B[0], B[1]);
        s += `<g pointer-events="none"><line x1="${f1(xa)}" y1="${f1(ya)}" x2="${f1(xb)}" y2="${f1(yb)}" stroke="#16181d" stroke-width="2" stroke-dasharray="3 5"/>
          ${[[xa, ya, o.vif], [xb, yb, 7 - o.vif]].map(([x, y, m]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="7" fill="${HEX[m]}" stroke="#16181d" stroke-width="2"/>`).join('')}</g>`;
      }
    }
    // noms des zones, par-dessus le pointillé (contour de la couleur de la zone : le nom reste lisible)
    const nom = (x, y, m, t) => { s += `<g pointer-events="none" class="cou-nom" style="--halo:${HEX[m]}">${T(x, y + t * .36, NOM[m], { t, g: 800, c: TEXTE(m) })}</g>`; };
    const t1 = Math.max(11, S * .048), t2 = Math.max(9, S * .036);
    D.forEach(([m, a]) => { const [x, y] = ctr(a, d + r * .47); nom(x, y, m, t1); });
    Z.forEach(([m, a]) => { const [x, y] = ctr(a, r * .83); nom(x, y, m, t2); });
    nom(cx, cy, centre, t2);
    return svg(S, S, s, type === 'add' ? 'Cercle chromatique de la synthèse additive : disques rouge, vert et bleu ; jaune, magenta et cyan dans les zones communes à deux disques, blanc au centre' : 'Cercle chromatique de la synthèse soustractive : disques cyan, magenta et jaune ; bleu, vert et rouge dans les zones communes à deux disques, noir au centre', null);
  }

  /* ---------- Projecteurs : disques de lumière sur un écran blanc, salle sombre ----------
     Toutes les zones communes sont obtenues par découpe : leur couleur est celle de la somme des lumières.
     Le nom de chaque zone est placé au point le plus éloigné de ses bords (recherche sur une grille). */
  function svgScene(W, discs, o) {
    o = o || {};
    const H = o.H || Math.round(Math.min(300, Math.max(220, W * .5))), id = 'sc' + (++nId) + '-', n = discs.length;
    const P = discs.map(d => ({ x: d.x * W, y: d.y * H, r: d.r * H, m: d.m, i: d.i == null ? 1 : d.i }));
    const c = (d, attr) => `<circle cx="${f1(d.x)}" cy="${f1(d.y)}" r="${f1(d.r)}" ${attr}/>`;
    let s = `<defs>${hachures(id + 'h')}${P.map((d, k) => `<clipPath id="${id}${k}">${c(d, '')}</clipPath>`).join('')}</defs>`;
    // intensité de chaque primaire dans la zone commune aux disques de la liste L
    const zone = L => { const I = { 1: 0, 2: 0, 4: 0 }; L.forEach(k => prim(P[k].m).forEach(p => { I[p] = Math.min(1, I[p] + P[k].i); })); return I; };
    const teinte = I => COU.melange(I[1], I[2], I[4]);
    const L = [];
    for (let e = 1; e < 1 << n; e++) L.push(Array.from({ length: n }, (_, k) => k).filter(k => e >> k & 1));
    L.sort((a, b) => a.length - b.length);
    L.forEach(Z => {
      const fond = o.cache && Z.length > 1 ? `url(#${id}h)` : teinte(zone(Z));
      s += Z.slice(1).reduce((g, k) => `<g clip-path="url(#${id}${k})">${g}</g>`, c(P[Z[0]], `fill="${fond}"`));
    });
    // noms des zones
    if (o.noms !== false) {
      L.forEach(Z => {
        let best = [0, 0, 0];
        for (let x = 6; x < W; x += 6) for (let y = 6; y < H; y += 6) {
          let ok = true, marge = Math.min(x, W - x, y, H - y);
          for (let k = 0; k < n && ok; k++) {
            const e = P[k].r - Math.hypot(x - P[k].x, y - P[k].y);
            if ((e > 0) !== Z.includes(k)) ok = false; else marge = Math.min(marge, Math.abs(e));
          }
          if (ok && marge > best[0]) best = [marge, x, y];
        }
        const I = zone(Z), cache = o.cache && Z.length > 1, t = cache ? '?' : COU.nommer(I[1], I[2], I[4]);
        if (best[0] < (t.length > 7 ? 24 : 15) || !(I[1] + I[2] + I[4])) return;
        const lum = .3 * I[1] + .59 * I[2] + .11 * I[4];
        // le nom entier tient dans sa zone : sinon il est déplacé, puis écrit un peu plus petit
        let taille = cache ? 22 : t.length > 7 ? 11.5 : 13;
        const place = (x, y, tt) => {
          const l = tt * .3 * t.length + 2, h = tt * .42; let m = 1e9;
          [-1, 0, 1].forEach(a => [-1, 1].forEach(b => {
            const u = x + a * l, v = y + b * h; m = Math.min(m, u, W - u, v, H - v);
            P.forEach((d, k) => { const e = d.r - Math.hypot(u - d.x, v - d.y); m = Math.min(m, Z.includes(k) ? e : -e); });
          }));
          return m;
        };
        if (!cache && place(best[1], best[2], taille) < 0) for (let tt = taille; tt >= 9; tt -= .5) {
          let b2 = [0, 0, 0];
          for (let x = 4; x < W; x += 4) for (let y = 4; y < H; y += 4) { const m = place(x, y, tt); if (m > b2[0]) b2 = [m, x, y]; }
          if (b2[0] > 0 || tt === 9) { if (b2[0] > 0) best = b2; taille = tt; break; }
        }
        s += `<g pointer-events="none">${T(best[1], best[2] + taille * .35, t, { t: taille, g: 800, c: cache || lum < .45 ? '#ffffff' : '#16181d' })}</g>`;
      });
    }
    if (o.glisser) P.forEach((d, k) => { s += c(d, `fill="transparent" class="cou-disque" data-d="${k}" tabindex="0" role="button" aria-label="Disque ${NOM[d.m]} : glisse-le, ou déplace-le avec les flèches du clavier"`); });
    return svg(W, H, s, o.cache ? `Lumières ${COU.lier(P.map(d => FEM[d.m]))} superposées sur un écran blanc, couleur à prévoir` : `Lumières ${COU.lier(P.map(d => FEM[d.m]))} projetées sur un écran blanc`);
  }

  /* ---------- nom d'une couleur à partir des trois intensités (projecteurs réglables) ---------- */
  COU.nommer = function (r, v, b) {
    const M = Math.max(r, v, b), m = Math.min(r, v, b);
    if (M < .05) return 'noir';
    let nom;
    if ((M - m) / M < .12) nom = 'blanc';
    else {
      let h = M === r ? ((v - b) / (M - m) + 6) % 6 : M === v ? (b - r) / (M - m) + 2 : (r - v) / (M - m) + 4;
      nom = ['rouge', 'orange', 'jaune', 'vert-jaune', 'vert', 'vert-bleu', 'cyan', 'bleu ciel', 'bleu', 'violet', 'magenta', 'rose'][Math.round(h * 2) % 12];
      if (m / M > .35) nom += ' pâle';
    }
    return M < .45 ? nom + ' sombre' : nom;
  };

  /* ---------- lampe vue de côté, face tournée vers la droite ---------- */
  const lampe = (x, y, m) => `<path d="M${x},${y - 15} h18 l16,-13 v56 l-16,-13 h-18 z" fill="#4a4e59"/><rect x="${x + 34}" y="${y - 28}" width="7" height="56" rx="2" fill="${HEX[m]}"/>`;
  const croix = (x, y, c) => `<path d="M${f1(x - 5)},${f1(y - 5)} l10,10 m0,-10 l-10,10" stroke="${c}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
  // faisceau : fond teinté de la couleur perçue entre deux abscisses
  const faisceau = (x0, x1, y, h, m) => (m ? `<rect x="${f1(x0)}" y="${y}" width="${f1(x1 - x0)}" height="${h}" fill="${HEX[m]}" opacity=".26"/>` : '');

  /* ---------- Lumière à travers des filtres ----------
     Trois rayons (rouge, vert, bleu) : ceux que le filtre absorbe s'y arrêtent (croix). */
  function svgFiltres(W, src, F, o) {
    o = o || {};
    W = Math.min(W, 620);
    const H = 186, y0 = 92, n = F.length, xl = 53, xe = W - 26, hf = 104, petit = W < 420, lib = petit ? 10.5 : 12;
    const xf = F.map((_, k) => xl + (xe - xl) * (k + 1) / (n + 1));
    let s = lampe(12, y0, src) + T(petit ? 34 : 38, 20, 'lampe', { t: lib, c: GRIS }) + T(petit ? 34 : 38, 34, FEM[src], { t: lib, g: 800 });
    // segments de faisceau et rayons
    const etats = [src];
    F.forEach(m => etats.push(etats[etats.length - 1] & m));
    const X = [xl].concat(xf, [xe]);
    etats.forEach((m, k) => { if (!o.cache || !k) s += faisceau(X[k], X[k + 1], y0 - 34, 68, m); });
    const L = prim(src), y = p => y0 + (PRIMAIRES.indexOf(p) - 1) * 21;
    if (!o.cache) {
      L.forEach(p => {
        etats.forEach((m, k) => {
          if (!(m & p)) return;
          const arret = k < n && !(etats[k + 1] & p), fin = arret ? X[k + 1] - 1 : X[k + 1] - (k < n ? 7 : 2);
          s += fl(X[k] + (k ? 9 : 3), y(p), fin - (arret ? 8 : 0), y(p), RAYON[p], { ep: 3, lt: 10 });
        });
      });
    }
    // filtres
    F.forEach((m, k) => {
      s += `<rect x="${f1(xf[k] - 7)}" y="${y0 - hf / 2}" width="14" height="${hf}" rx="4" fill="${HEX[m]}" fill-opacity=".82" stroke="${HEX[m]}"/>`;
      s += T(xf[k], 20, 'filtre', { t: lib, c: GRIS }) + T(xf[k], 34, NOM[m], { t: lib, g: 800 });
      if (!o.cache) {
        const a = etats[k] & ~m;
        prim(a).forEach(p => { s += croix(xf[k], y(p), '#ffffff'); });
        s += T(xf[k], H - 24, 'absorbe', { t: lib, c: GRIS }) + T(xf[k], H - 10, a ? prim(a).map(p => (petit ? LETTRE[p] : NOM[p])).join(', ') : 'rien', { t: lib, g: 800 });
      }
    });
    // écran et résultat
    const res = etats[n];
    s += `<defs>${hachures('fl' + (++nId))}</defs><rect x="${xe}" y="${y0 - 48}" width="14" height="96" rx="3" fill="${o.cache ? `url(#fl${nId})` : HEX[res]}" stroke="${GRIS}"/>`;
    s += T(W - 10, 20, 'écran', { t: lib, c: GRIS, a: 'end' }) + T(W - 10, 34, o.cache ? '?' : NOM[res], { t: o.cache ? 15 : lib, g: 800, a: 'end' });
    return svg(W, H, s, `Lampe ${FEM[src]}, filtre${n > 1 ? 's' : ''} ${COU.lier(F.map(m => NOM[m]))}, ${o.cache ? 'couleur à prévoir sur l\'écran' : `écran ${NOM[res]}`}`);
  }

  /* ---------- Œil vu de côté, regard vers le bas à gauche ---------- */
  const oeil = (x, y) => `<g transform="translate(${f1(x)},${f1(y)}) rotate(-35)"><path d="M-17,0 Q0,-15 17,0 Q0,15 -17,0 Z" fill="#ffffff"/><circle r="7.4" cx="-3" fill="#55585f"/><circle r="3.6" cx="-3" fill="#16181d"/></g>`;

  /* ---------- Lumière sur une surface opaque ----------
     Une colonne par lumière primaire reçue : diffusée (flèches vers le haut) ou absorbée (croix). */
  function svgSurface(W, src, m, o) {
    o = o || {};
    W = Math.min(W, 520);
    const H = 208, ys = 132, L = prim(src), res = src & m, col = (W - (W < 260 ? 56 : 66)) / 3, id = 'sf' + (++nId), t = W < 260 ? 9.5 : W < 380 ? 10.5 : 12;
    let s = `<defs>${hachures(id)}</defs><rect x="14" y="${ys}" width="${W - 28}" height="30" rx="4" fill="${o.cache ? `url(#${id})` : HEX[res]}" stroke="${GRIS}"/>`;
    s += T(W / 2, ys + 20, o.cache ? '?' : (o.nom || 'surface') + ' : couleur perçue ' + NOM[res], { t: o.cache ? 16 : W < 380 ? 11.5 : 13, g: 800, c: o.cache ? '#ffffff' : TEXTE(res) });
    s += oeil(W - 26, 26);
    L.forEach((p, k) => {
      const x = 14 + col * (k + (3 - L.length) / 2 + .55), diff = m & p;
      s += fl(x - 34, 40, x - 3, ys - 3, RAYON[p], { ep: 3, lt: 11 });
      s += T(Math.max(x - 36, 14 + t * .3 * FEM[p].length), 32, FEM[p], { t, g: 800, c: RAYON[p] });   // jamais contre le bord gauche
      if (o.cache) return;
      if (diff) {
        // diffusion : dans toutes les directions, une flèche plus marquée vers l'œil
        [[-.15, 48, 1.8, .6], [.32, 58, 1.8, .6], [.72, 82, 3, 1]].forEach(([a, l, ep, op]) => { s += `<g opacity="${op}">${fl(x + 4 + 5 * Math.sin(a), ys - 5, x + 4 + l * Math.sin(a), ys - 3 - l * Math.cos(a), RAYON[p], { ep, lt: 5 + 2 * ep })}</g>`; });
      } else s += croix(x, ys - 1, '#ffffff');
      s += T(x, ys + 48, diff ? 'diffusée' : 'absorbée', { t, g: 800, c: diff ? CLAIR : GRIS });
    });
    if (!o.cache) s += T(W / 2, H - 8, res ? `L'œil reçoit : ${COU.somme(res)}` : 'L\'œil ne reçoit aucune lumière', { t, c: GRIS });
    return svg(W, H, s, o.cache ? `Lumière ${FEM[src]} sur une surface dont la couleur est à prévoir` : `Lumière ${FEM[src]} : ${COU.lesLum(res)} diffusée${prim(res).length > 1 ? 's' : ''}, ${COU.lesLum(src & ~m)} absorbée${prim(src & ~m).length > 1 ? 's' : ''}, couleur perçue ${NOM[res]}`);
  }

  /* ---------- Objets, dans une boîte 100 × 100 ----------
     c : couleur du corps ; les détails (queue, tige, cœur) sont eux aussi éclairés par la lampe. */
  function dessinObjet(id, m, l, cache) {
    const c = cache || HEX[m & l], d = k => cache || HEX[k & l], b = `stroke="${cache || (m & l) ? 'rgba(0,0,0,.35)' : '#6b6e76'}" stroke-width="1.6" stroke-linejoin="round"`;
    const bt = `stroke="${l & 2 ? 'rgba(0,0,0,.35)' : '#6b6e76'}" stroke-width="1.2"`, reflet = !cache && (m & l) ? `fill="${HEX[7]}" opacity=".28"` : 'fill="none"';
    switch (id) {
      case 'tomate': return `<path d="M50,30 C78,20 94,38 91,60 C88,82 68,92 50,92 C32,92 12,82 9,60 C6,38 22,20 50,30 Z" fill="${c}" ${b}/><path d="M50,30 L44,14 L54,13 L54,28 L72,24 L60,35 L66,46 L50,38 L34,46 L40,35 L28,24 Z" fill="${d(2)}" ${bt}/><ellipse cx="27" cy="54" rx="6" ry="12" ${reflet} transform="rotate(18 27 54)"/>`;
      case 'poivron': return `<path d="M50,32 C62,22 88,24 88,48 C88,70 74,92 62,92 C56,92 54,87 50,87 C46,87 44,92 38,92 C26,92 12,70 12,48 C12,24 38,22 50,32 Z" fill="${c}" ${b}/><path d="M50,34 C46,52 46,70 50,87" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/><path d="M44,31 C46,20 44,14 38,9 L48,7 C55,14 56,22 56,31 Z" fill="${d(2)}" ${bt}/><ellipse cx="26" cy="50" rx="5" ry="14" ${reflet}/>`;
      case 'maillot': return `<path d="M34,14 C40,24 60,24 66,14 L92,28 L82,48 L73,43 L73,90 L27,90 L27,43 L18,48 L8,28 Z" fill="${c}" ${b}/><path d="M34,14 C40,24 60,24 66,14" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="4"/>`;
      case 'citron': return `<path d="M8,58 C14,54 15,50 20,42 C32,22 66,20 80,42 C84,50 86,54 93,58 C86,63 84,68 80,74 C66,94 32,92 20,74 C15,68 14,63 8,58 Z" fill="${c}" ${b}/><ellipse cx="38" cy="42" rx="13" ry="6" ${reflet} transform="rotate(-22 38 42)"/>`;
      case 'fleur': return `<path d="M50,52 C52,70 50,84 48,97" fill="none" stroke="${d(2)}" stroke-width="5"/><path d="M50,82 C60,68 74,70 80,74 C74,84 62,88 50,82 Z" fill="${d(2)}" ${bt}/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="50" cy="20" rx="13" ry="16" fill="${c}" ${b} transform="rotate(${a} 50 40)"/>`).join('')}<circle cx="50" cy="40" r="9" fill="${d(3)}" ${b}/>`;
      case 'seau': return `<path d="M17,36 C18,4 82,4 83,36" fill="none" stroke="#8d8f94" stroke-width="3.5"/><path d="M14,36 L86,36 L76,92 L24,92 Z" fill="${c}" ${b}/><ellipse cx="50" cy="36" rx="36" ry="8" fill="${c}" ${b}/><ellipse cx="50" cy="37" rx="30" ry="5" fill="rgba(0,0,0,.35)"/>`;
      case 'tasse': return `<path d="M72,42 C98,36 96,74 68,72" fill="none" stroke="${c}" stroke-width="8"/><path d="M14,32 L76,32 L72,78 C70,90 20,90 18,78 Z" fill="${c}" ${b}/><ellipse cx="45" cy="32" rx="31" ry="7" fill="${c}" ${b}/><ellipse cx="45" cy="33" rx="25" ry="4.5" fill="rgba(0,0,0,.3)"/>`;
      default: return `<path d="M28,70 L30,20 C40,14 60,14 70,20 L72,70 Z" fill="${c}" ${b}/><ellipse cx="50" cy="74" rx="44" ry="11" fill="${c}" ${b}/><path d="M28.5,58 L71.5,58 L72,70 C60,76 40,76 28,70 Z" fill="rgba(255,255,255,.12)"/>`;
    }
  }
  const svgObjet = (id, m, o) => { o = o || {}; return `<svg viewBox="0 0 100 100" class="cou-objet" aria-hidden="true">${dessinObjet(id, m, o.lampe == null ? 7 : o.lampe)}</svg>`; };

  // un objet sous une lampe colorée, dans une salle sombre
  function svgScenette(W, x, l, o) {
    o = o || {};
    W = Math.min(W, 340);
    const H = 226, c = W / 2, id = 'st' + (++nId), k = 1.32, res = x.m & l;
    let s = `<defs>${hachures(id)}</defs><path d="M${c - 22},34 L${c - 104},${H - 26} L${c + 104},${H - 26} L${c + 22},34 Z" fill="${HEX[l]}" opacity=".2"/>`;
    s += `<path d="M${c - 13},4 h26 l10,22 h-46 z" fill="#4a4e59"/><rect x="${c - 24}" y="26" width="48" height="8" rx="2" fill="${HEX[l]}"/>`;
    s += T(c + 34, 22, `lampe ${FEM[l]}`, { a: 'start', g: 800 });
    s += `<ellipse cx="${c}" cy="${H - 27}" rx="100" ry="9" fill="${NUIT2}"/><g transform="translate(${f1(c - 50 * k)},${H - 27 - 97 * k}) scale(${k})">${dessinObjet(x.id, x.m, l, o.cache ? `url(#${id})` : null)}</g>`;
    if (o.cache) s += T(c, H - 27 - 38 * k + 8, '?', { t: 30, g: 800, c: '#ffffff' });
    s += T(c, H - 6, o.cache ? `${x.nom} ${COU.adj(x, x.m)} (en lumière blanche)` : `${x.nom} : couleur perçue ${NOM[res]}`, { t: 12.5, g: 800 });
    return svg(W, H, s, `${x.nom} ${COU.adj(x, x.m)} sous une lampe ${FEM[l]}, ${o.cache ? 'couleur à prévoir' : `couleur perçue : ${NOM[res]}`}`);
  }

  /* ---------- Lumière blanche et trois types de cônes ---------- */
  function svgBlanche(W) {
    W = Math.min(W, 600);
    const H = 190, y0 = 100, t = W < 420 ? 10.5 : 12.5, xa = W * .4, xo = W - (W < 420 ? 102 : 166);
    let s = lampe(12, y0, 7) + T(40, 40, 'lumière', { t, c: GRIS }) + T(40, 54, 'blanche', { t, g: 800 }) + faisceau(53, xa, y0 - 10, 20, 7);
    s += fl(56, y0, xa, y0, '#ffffff', { ep: 3, lt: 11 });
    s += `<path d="M${f1(xa + 14)},38 q-10,0 -10,16 v${y0 - 70} q0,14 -8,16 q8,2 8,16 v${y0 - 70} q0,16 10,16" fill="none" stroke="${GRIS}" stroke-width="2"/>`;
    s += T((xa + xo) / 2 + 6, 20, 'elle contient', { t, c: GRIS }) + T(xo + (W - xo) / 2, 20, 'rétine de l\'œil', { t, c: GRIS });
    PRIMAIRES.forEach((p, k) => {
      const y = y0 + (k - 1) * 46;
      s += T((xa + xo) / 2 + 6, y - 7, FEM[p], { t, g: 800, c: RAYON[p] }) + fl(xa + 20, y, xo - 6, y, RAYON[p], { ep: 3, lt: 11 });
      s += `<path d="M${f1(xo)},${y} l26,-10 v20 z" fill="${RAYON[p]}"/><rect x="${f1(xo + 26)}" y="${y - 10}" width="16" height="20" rx="4" fill="${RAYON[p]}" opacity=".55"/>`;
      s += T(xo + 47, y + 4, W < 420 ? 'cônes ' + LETTRE[p] : 'cônes « ' + NOM[p] + ' »', { t, a: 'start', g: 800 });
    });
    return svg(W, H, s, 'La lumière blanche contient des lumières rouge, verte et bleue ; trois types de cônes de la rétine y sont sensibles');
  }

  /* ---------- Absorption, diffusion, transmission ---------- */
  function svgPhenomenes(W, type) {
    W = Math.min(W, 260);
    const H = 150, c = W / 2, y = 74, clair = '#fff3b0';
    let s = `<rect x="${c - 15}" y="18" width="30" height="${H - 36}" rx="4" fill="${type === 'transmission' ? '#8fb7c9' : '#7c6a5c'}" fill-opacity="${type === 'transmission' ? .45 : 1}" stroke="${GRIS}"/>`;
    s += fl(16, type === 'transmission' ? y : 34, c - 18, y, clair, { ep: 3, lt: 11 });
    if (type === 'absorption') s += croix(c - 8, y, '#ffffff');
    if (type === 'diffusion') [-74, -48, 2, 30, 62].forEach(a => { const r = a * Math.PI / 180, l = 62; s += fl(c - 19 - 4 * Math.cos(r), y + 6 + 4 * Math.sin(r) * .4, c - 19 - l * Math.cos(r), y + 6 + l * Math.sin(r), clair, { ep: 2, lt: 9 }); });
    if (type === 'transmission') s += fl(c + 18, y, W - 14, y, clair, { ep: 3, lt: 11 }) + `<line x1="${c - 16}" y1="${y}" x2="${c + 18}" y2="${y}" stroke="${clair}" stroke-width="3" stroke-dasharray="4 4"/>`;
    return svg(W, H, s, { absorption: 'La lumière arrive sur la matière et disparaît', diffusion: 'La lumière est renvoyée par la matière dans toutes les directions', transmission: 'La lumière traverse la matière' }[type]);
  }

  Object.assign(COU, { svgCercle, svgScene, svgFiltres, svgSurface, svgObjet, svgScenette, svgBlanche, svgPhenomenes });
})();
