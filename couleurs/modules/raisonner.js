/* ============================================================
   Aide « Raisonner étape par étape » (complète l'objet COU).

   Un seul cercle chromatique, celui de la synthèse ADDITIVE, dans tous les cas (filtres, peintures,
   objets éclairés). À chaque étape, l'élève enlève du cercle les lumières primaires absentes ou
   absorbées ; le centre donne toujours la couleur de la lumière qui reste.
   Une pastille est posée à la place de la couleur de la lampe, du filtre, de la peinture ou de l'objet :
   les disques qui la contiennent sont les lumières envoyées, transmises ou diffusées ; les autres sont à enlever.

   Une étape : { m (couleur, 0 à 7), verbe, nom, col, un }  créée par
     COU.ET.lampe(m), COU.ET.blanche()        lampe colorée, lumière blanche
     COU.ET.filtre(m), COU.ET.verre(m)        filtre, verre de lunettes
     COU.ET.peinture(m)                       peinture ou encre du mélange
     COU.ET.objet(x), COU.ET.bande(m)         objet de COU.OBJETS, bande d'un drapeau
   Un raisonnement : { E: [étapes], fin: « celle de l'écran » }
                  ou { L: [{ nom, E, fin }, …] } : plusieurs raisonnements au choix (drapeau)
   COU.raisonner(zone, R)      monte l'outil dans une zone
   COU.boutonRais(R, suite)    HTML du bouton qui ouvre l'outil juste en dessous (suite : HTML placé à côté)
   COU.raisOuvert(R)           HTML de l'outil déjà ouvert (exemple d'un cours)
   ============================================================ */
(function () {
  'use strict';
  const COU = window.COU, LA = window.LA, { NOM, FEM, HEX, TEXTE, PRIMAIRES, prim, past, leset } = COU;
  const { txt, f1 } = LA, Maj = LA.cap;

  /* ---------- étapes ---------- */
  const TRANSMET = { oui: 'transmet', ote: 'absorbe' }, RENVOIE = { oui: 'renvoie', ote: 'absorbe' }, DIFFUSE = { oui: 'diffuse', ote: 'absorbe' };
  const ET = {
    lampe: m => ({ m, source: true, nom: `la lampe ${FEM[m]}`, col: `lampe ${FEM[m]}`, verbe: { oui: 'envoie', ote: 'n\'envoie pas' } }),
    blanche: () => ({ m: 7, source: true, nom: 'la lumière blanche', col: 'lumière blanche', verbe: { oui: 'contient', ote: 'ne contient pas' } }),
    filtre: m => ({ m, nom: `le filtre ${NOM[m]}`, col: `après le filtre ${NOM[m]}`, un: 'Un filtre', verbe: TRANSMET }),
    verre: m => ({ m, nom: `le verre ${NOM[m]}`, col: `après le verre ${NOM[m]}`, un: 'Un verre coloré', verbe: TRANSMET }),
    peinture: m => ({ m, nom: `la peinture ${NOM[m]}`, col: `après la peinture ${NOM[m]}`, un: 'Une peinture', verbe: RENVOIE }),
    objet: x => ({ m: x.m, nom: x.le, col: `diffusé par ${x.le}`, un: 'Un objet', verbe: DIFFUSE }),
    bande: m => ({ m, nom: `la bande ${FEM[m]}`, col: `diffusé par la bande ${FEM[m]}`, un: 'Un tissu', verbe: DIFFUSE }),
  };

  /* ---------- cercle dessiné ---------- */
  const S = 340, H = 326, R = 98, D = 58, CX = S / 2, CY = 184, ANG = { 1: -90, 2: 150, 4: 30 };
  const pt = (a, t) => [CX + t * Math.cos(a * Math.PI / 180), CY + t * Math.sin(a * Math.PI / 180)];
  const C = p => pt(ANG[p], D);
  const cercle = (p, attr) => `<circle cx="${f1(C(p)[0])}" cy="${f1(C(p)[1])}" r="${R}" ${attr}/>`;
  // une primaire : dans la partie du disque qui n'appartient qu'à elle, à côté de son nom
  const PRIM = { 1: [170, 98], 2: [108, 268], 4: [232, 268] };
  // place d'une couleur : dans son disque, dans la zone commune à deux disques ; le noir est hors des disques
  const place = m => { const L = prim(m); return !L.length ? [40, 46] : L.length === 1 ? PRIM[m] : pt(ANG[7 - m] + 180, 74); };
  let nId = 0;

  // reste : lumières encore présentes ; mq : couleur de la pastille (null : aucune) ; fin : centre mis en valeur
  function dessin(reste, mq, fin) {
    const id = 'ra' + (++nId) + '-', dans = (L, h) => L.reduce((g, p) => `<g clip-path="url(#${id}${p})">${g}</g>`, h);
    let s = `<defs>${PRIMAIRES.map(p => `<clipPath id="${id}${p}">${cercle(p, '')}</clipPath>`).join('')}</defs><rect width="${S}" height="${H}" rx="14" fill="#1b1d23"/>`;
    // zones : somme des lumières présentes
    [[1], [2], [4], [1, 2], [2, 4], [4, 1], [1, 2, 4]].forEach(L => {
      const m = L.reduce((a, p) => a | (reste & p), 0);
      if (m) s += dans(L.slice(1), cercle(L[0], `fill="${HEX[m]}"`));
    });
    PRIMAIRES.forEach(p => { s += cercle(p, reste & p ? 'fill="none" stroke="#1b1d23" stroke-width="1"' : 'fill="none" stroke="#b9bcc4" stroke-width="1.6" stroke-dasharray="4 5"'); });
    // noms des disques ; celui d'une lumière enlevée est barré
    PRIMAIRES.forEach(p => {
      const [x, y] = pt(ANG[p], D + R * .66), la = reste & p;
      s += txt(x, y + 5, NOM[p], { a: 'middle', t: 15, g: 800, c: la ? TEXTE(p) : '#b9bcc4' });
      if (!la) s += `<line x1="${f1(x - 24)}" y1="${f1(y)}" x2="${f1(x + 24)}" y2="${f1(y)}" stroke="#b9bcc4" stroke-width="2"/>`;
    });
    // centre : couleur de la lumière qui reste
    s += `<circle cx="${CX}" cy="${CY}" r="31" fill="${HEX[reste]}" stroke="${fin || !reste ? '#ffffff' : '#16181d'}" stroke-width="${fin ? 5 : 2}"/>${fin ? `<circle cx="${CX}" cy="${CY}" r="34.5" fill="none" stroke="#16181d" stroke-width="2"/>` : ''}`;
    s += txt(CX, CY + 5, NOM[reste], { a: 'middle', t: 14, g: 800, c: TEXTE(reste) });
    // pastille ; le blanc est au centre, dans les trois disques : un anneau autour du centre, avec son nom
    if (mq === 7) {
      s += `<circle cx="${CX}" cy="${CY}" r="36" fill="none" stroke="#ffffff" stroke-width="4"/><circle cx="${CX}" cy="${CY}" r="39" fill="none" stroke="#16181d" stroke-width="2"/>`;
      if (reste !== 7) s += `<rect x="${CX - 27}" y="${CY + 28}" width="54" height="22" rx="11" fill="${HEX[7]}" stroke="#16181d" stroke-width="2"/>${txt(CX, CY + 43.5, NOM[7], { a: 'middle', t: 12, g: 800, c: TEXTE(7) })}`;
    } else if (mq != null) {
      const [x, y] = place(mq);
      s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="23" fill="${HEX[mq]}" stroke="#ffffff" stroke-width="4"/><circle cx="${f1(x)}" cy="${f1(y)}" r="26" fill="none" stroke="#16181d" stroke-width="2"/>${txt(x, y + 4, NOM[mq], { a: 'middle', t: NOM[mq].length > 5 ? 9.5 : 12, g: 800, c: TEXTE(mq) })}`;
    }
    // zones sensibles au clavier (à la souris et au doigt : le disque dont le centre est le plus proche)
    PRIMAIRES.forEach(p => { s += cercle(p, `fill="transparent" class="ra-disque" data-p="${p}" tabindex="0" role="button" aria-pressed="${!(reste & p)}" aria-label="Lumière ${FEM[p]} : ${reste & p ? 'présente, enlève-la' : 'enlevée, remets-la'}"`); });
    return `<svg viewBox="0 0 ${S} ${H}" class="cou-svg ra-svg" role="group" aria-label="Cercle chromatique additif, lumières restantes : ${reste ? COU.et(reste) : 'aucune'}">${s}</svg>`;
  }

  /* ---------- un raisonnement : { E, fin } ---------- */
  function un(zone, { E, fin }) {
    let k = 0, avant = 7, reste = 7, ok = false, msg = '';
    const bilan = [], le = p => 'le ' + NOM[p];         // bilan : lumières présentes après chaque étape validée

    function consigne(e) {
      if (e.source) return `<p>Où est le <b>${NOM[e.m]}</b> sur le cercle ? Les disques qui le contiennent sont les lumières de départ.</p><p><b>Touche les autres disques pour les enlever.</b> S'il n'y en a pas, valide.</p>`;
      const ou = e.m === 7 ? 'L\'anneau montre le <b>blanc</b> : il est dans les trois disques.' : !e.m ? 'La pastille montre le <b>noir</b> : il n\'est dans aucun disque.' : `La pastille montre le <b>${NOM[e.m]}</b>.`;
      return `<p>${ou} ${Maj(e.nom)} <b>${e.verbe.oui}</b> les lumières des disques qui contiennent la pastille et <b>absorbe</b> les autres.</p><p><b>Touche les lumières absorbées pour les enlever.</b> S'il n'y en a pas, valide.</p>`;
    }
    function reussite(e) {
      const ote = avant & ~e.m, L = [];
      if (e.source) L.push(`${Maj(e.nom)} ${e.verbe.oui} ${leset(e.m)}.`);
      else if (!avant) L.push(`${Maj(e.nom)} ne reçoit plus de lumière.`);
      else {
        L.push(ote ? `${Maj(e.nom)} absorbe ${leset(ote)}.` : `${Maj(e.nom)} n'absorbe aucune de ces lumières.`);
        L.push(reste ? `Il reste ${leset(reste)}.` : 'Il ne reste aucune lumière.');
      }
      L.push(`Au centre : ${past(reste)}`);
      return L.map(t => `<p>${t}</p>`).join('');
    }
    function erreur(e) {
      const trop = prim(avant & e.m & ~reste)[0], ou = `Le ${NOM[e.m]}`;
      if (trop) return `<p>${ou} est dans le disque ${NOM[trop]} : ${e.nom} ${e.verbe.oui} ${le(trop)}.</p><p>Remets-le.</p>`;
      const oubli = prim(reste & ~e.m)[0];
      return `<p>${ou} n'est pas dans le disque ${NOM[oubli]} : ${e.nom} ${e.verbe.ote} ${le(oubli)}.</p><p>Enlève-le.</p>`;
    }
    // suivi du raisonnement : une colonne par étape, les lumières encore présentes
    const suivi = () => `<div class="ra-suivi" style="--n:${E.length}">${E.map((e, i) => {
      const fait = bilan[i] != null, m = bilan[i];
      return `<div class="ra-col${i === k && !ok ? ' ra-ici' : ''}"><p>${e.col}</p><div class="ra-pts">${PRIMAIRES.map(p => `<span class="${fait && !(m & p) ? 'ra-non' : ''}" style="${fait && m & p ? `background:${HEX[p]};color:${TEXTE(p)}` : ''}">${fait ? { 1: 'R', 2: 'V', 4: 'B' }[p] : '?'}</span>`).join('')}</div><p class="ra-c">${fait ? past(m) : '&nbsp;'}</p></div>`;
    }).join('')}</div>`;

    function rendre(focus) {
      const e = E[k], fini = ok && k === E.length - 1, suivante = E[k + 1];
      let t = `<p class="ra-titre">Étape ${k + 1} sur ${E.length} : ${e.nom.replace(/^l[ea] /, '')}</p>`;
      if (ok) t += `<div class="ra-msg ra-juste" role="status">${reussite(e)}</div>`;
      else t += `<div class="ra-cons">${consigne(e)}</div>${msg ? `<div class="ra-msg ra-faux" role="alert">${msg}</div>` : ''}<button type="button" class="btn-primary" data-r="valider">Valider</button>`;
      if (fini) t += `<p class="ra-fin">Lis la couleur au centre du cercle : c'est ${fin}.</p><button type="button" class="btn-small" data-r="debut">↺ Refaire le raisonnement</button>`;
      else if (ok) t += `<button type="button" class="btn-primary" data-r="suite">${Maj(suivante.nom.replace(/^l[ea] /, ''))} →</button>`;
      zone.innerHTML = `${suivi()}<div class="ra-corps"><div class="ra-cercle">${dessin(reste, fini ? null : e.m, fini)}</div><div class="ra-texte">${t}</div></div>`;
      const f = focus && zone.querySelector(focus);
      if (f) f.focus({ preventScroll: true });
    }
    function toucher(p, clavier) {
      if (ok) return;
      if (!(avant & p)) msg = `<p>La lumière ${FEM[p]} a déjà disparu.</p><p>${E[k].un} n'ajoute jamais de lumière.</p>`;
      else { reste ^= p; msg = ''; }
      rendre(clavier ? `[data-p="${p}"]` : null);
    }
    zone.addEventListener('click', ev => {
      const b = ev.target.closest('[data-r]'), s = ev.target.closest('.ra-svg');
      if (s) {
        const q = s.getBoundingClientRect(), x = (ev.clientX - q.left) * S / q.width, y = (ev.clientY - q.top) * H / q.height;
        const L = PRIMAIRES.map(p => [Math.hypot(x - C(p)[0], y - C(p)[1]), p]).sort((a, c) => a[0] - c[0]);
        // au centre, les trois disques se valent : rien n'est enlevé au hasard
        if (L[0][0] < R && Math.hypot(x - CX, y - CY) > 31) toucher(L[0][1]);
        return;
      }
      if (!b) return;
      const a = b.dataset.r;
      if (a === 'valider') {
        if (reste === (avant & E[k].m)) { ok = true; msg = ''; bilan[k] = reste; } else msg = erreur(E[k]);
      } else if (a === 'suite') { k++; avant = reste; ok = false; }
      else { k = 0; avant = reste = 7; ok = false; bilan.length = 0; }
      rendre('[data-r]');
      // le cercle et le texte de l'étape restent ensemble à l'écran
      if (a !== 'valider') setTimeout(() => { const c = zone.querySelector('.ra-corps'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 30);
    });
    zone.addEventListener('keydown', ev => {
      const d = ev.target.closest('.ra-disque');
      if (d && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); toucher(+d.dataset.p, true); }
    });
    rendre();
  }

  /* ---------- un ou plusieurs raisonnements ---------- */
  function raisonner(zone, r) {
    if (r.E) { un(zone, r); return; }
    zone.innerHTML = `<div class="cou-puces ra-choix" role="group" aria-label="Raisonnement">${r.L.map((x, i) => `<button type="button" class="cou-puce" data-l="${i}">${x.nom}</button>`).join('')}</div><div class="ra-un"></div>`;
    const B = [...zone.querySelectorAll('[data-l]')];
    // chaque raisonnement garde son avancement
    const Z = r.L.map(() => null), z = zone.querySelector('.ra-un');
    const montrer = i => {
      B.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      if (!Z[i]) { Z[i] = document.createElement('div'); z.appendChild(Z[i]); un(Z[i], r.L[i]); }
      Z[i] && Z.forEach((d, j) => { if (d) d.hidden = i !== j; });
    };
    B.forEach((b, i) => { b.onclick = () => montrer(i); });
    montrer(0);
  }

  /* ---------- bouton placé dans du HTML : le raisonnement est gardé en mémoire par son numéro ---------- */
  const garde = [];
  const OUVRIR = 'Raisonner étape par étape', FERMER = 'Masquer le raisonnement';
  const boutonRais = (r, suite) => `<div class="ra-zone"><p class="ra-boutons"><button type="button" class="btn-small ra-b" data-ra="${garde.push(r) - 1}" aria-expanded="false">${OUVRIR}</button>${suite || ''}</p></div>`;
  const raisOuvert = r => LA.outil(z => { z.classList.add('ra-aide'); raisonner(z, r); });
  document.addEventListener('click', ev => {
    const b = ev.target.closest && ev.target.closest('.ra-b');
    if (!b) return;
    const z = b.closest('.ra-zone');
    let d = z.querySelector('.ra-aide');
    if (!d) { d = document.createElement('div'); d.className = 'ra-aide'; d.hidden = true; z.appendChild(d); raisonner(d, garde[+b.dataset.ra]); }
    d.hidden = !d.hidden;
    b.textContent = d.hidden ? OUVRIR : FERMER;
    b.setAttribute('aria-expanded', String(!d.hidden));
    if (!d.hidden) setTimeout(() => d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 30);
  });

  Object.assign(COU, { ET, raisonner, boutonRais, raisOuvert });
})();
