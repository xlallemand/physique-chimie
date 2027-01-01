/* ============================================================
   Pages communes aux quatre applications « Incertitudes de mesure ».
   Se charge après inc.js ; pageCalculatrice demande aussi situations.js et calculatrices.js.
     INC.pageExercices(o)     liste des exercices, puis un exercice à la fois
     INC.pageCalculatrice(o)  mode d'emploi de la calculatrice, puis vérification
   ============================================================ */
(function () {
  'use strict';
  const INC = window.INC;

  /* ============================================================
     PAGE D'EXERCICES : liste, puis un exercice à la fois
     o = { app, page, cle (stockage), n (numéro du module), intro } ; contenu : INC.EXERCICES, INC.GROUPES_EX
     Barème par question : 2 points, 1 après une erreur, 0 si la correction est affichée.
     ============================================================ */
  function pageExercices(P) {
    const app = P.app, EX = INC.EXERCICES;
    const lireR = () => { try { return JSON.parse(localStorage.getItem(P.cle)) || {}; } catch (e) { return {}; } };
    const noter = (id, pts, max) => { try { const r = lireR(); if (!r[id] || pts / max > r[id].pts / r[id].max) r[id] = { pts, max }; localStorage.setItem(P.cle, JSON.stringify(r)); } catch (e) { /* stockage indisponible */ } };
    function liste() {
      const res = lireR();
      app.innerHTML = `<div class="er-card"><span class="er-badge">MODULE ${P.n} · EXERCICES</span><h2 class="er-titre">Exercices</h2><p class="er-contexte">${P.intro}</p>
          <p class="er-petit" style="margin-top:8px">Barème de chaque question : 2 points juste du premier coup, 1 point après une erreur, 0 point si tu regardes la correction.</p></div>
        ${INC.GROUPES_EX.map(g => `<div class="er-card ph-ex-groupe"><h3 class="cours-titre">${g.titre}</h3><div class="ph-ex-liste">${EX.filter(e => e.groupe === g.id).map(e => { const r = res[e.id];
          return `<button type="button" class="ph-ex-carte${r ? ' fait' : ''}" data-id="${e.id}"><span class="ph-ex-num">${r ? '✓' : e.id}</span><span><span class="ph-ex-titre" style="display:block">Exercice ${e.id} : ${e.titre}</span><span class="ph-ex-desc" style="display:block">${e.desc}</span>${r ? `<span class="ph-ex-score" style="display:block">Meilleur score : ${r.pts} / ${r.max}</span>` : ''}</span></button>`; }).join('')}</div></div>`).join('')}`;
      app.querySelectorAll('.ph-ex-carte').forEach(b => { b.onclick = () => exercice(EX.findIndex(e => e.id === b.dataset.id)); });
      window.scrollTo(0, 0);
    }
    function exercice(i) {
      // les parties sont recopiées : chaque essai repart de zéro
      const e = EX[i], ps = (typeof e.parties === 'function' ? e.parties() : e.parties).map(p => Object.assign({}, p)), max = ps.length * 2, suivant = EX[i + 1];
      app.innerHTML = `<div class="er-card"><div class="ph-ex-nav"><span class="er-badge" style="margin:0">MODULE ${P.n} · EXERCICE ${e.id}</span><button type="button" class="ph-retour-liste" data-a="liste">← Liste des exercices</button></div><h2 class="er-titre" style="margin-top:8px">${e.titre}</h2></div>
        <div class="er-card ph-contexte">${e.contexte}</div><div class="er-card ph-question"><div data-a="parties"></div><div data-a="bilan"></div></div>`;
      window.scrollTo(0, 0);
      app.querySelector('[data-a="liste"]').onclick = liste;
      // évite qu'un double appui sur « Exercice suivant » réponde à la nouvelle question
      app.style.pointerEvents = 'none'; setTimeout(() => { app.style.pointerEvents = ''; }, 350);
      INC.question(app.querySelector('[data-a="parties"]'), { parties: ps }, { fin(_, etat) {
        const pts = etat.details.reduce((s, d) => s + (d.vue ? 0 : d.erreurs ? 1 : 2), 0), b = app.querySelector('[data-a="bilan"]');
        noter(e.id, pts, max);
        b.innerHTML = `<div class="${pts ? 'callout-success' : 'callout'} er-retour ph-bilan"><p><b class="${pts ? 'er-ok' : ''}">Exercice terminé : ${pts} / ${max} points.</b></p>${pts === max ? '<p>Tout juste du premier coup, bravo !</p>' : '<p>Relis les corrections, puis refais l\'exercice plus tard pour vérifier.</p>'}</div>
          <div class="er-actions"><button type="button" class="btn-secondary" data-a="re">↺ Refaire</button><button type="button" class="btn-secondary" data-a="liste2">Liste des exercices</button>${suivant ? `<button type="button" class="btn-primary" data-a="suiv">Exercice ${suivant.id} →</button>` : ''}</div>`;
        b.querySelector('[data-a="re"]').onclick = () => exercice(i);
        b.querySelector('[data-a="liste2"]').onclick = liste;
        if (suivant) b.querySelector('[data-a="suiv"]').onclick = () => exercice(i + 1);
        if (pts === max) INC.confettis();
        setTimeout(() => b.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
      } }, 'exercice');
    }
    liste();
    INC.menu(P.page);
  }

  /* ============================================================
     PAGE « MA CALCULATRICE » : mode d'emploi, puis vérification
     o = { guide, verif (zones), suite [href, texte], tailles (nombres de mesures), nbParties (2 : moyenne et écart-type ; 3 : avec l'incertitude-type) }
     Page faite quand deux séries ont été traitées sans afficher la réponse.
     ============================================================ */
  function pageCalculatrice(P) {
    INC.modeEmploi(P.guide);
    let reussies = 0, num = 0; const ordre = INC.melanger(INC.SERIES_A), zone = P.verif;
    (function serie() {
      num++;
      const ex = num === 1, c = ex ? { gr: 'm', moy: 'm̄', unite: 'g', dec: 2 } : ordre[(num - 2) % ordre.length], t = ex ? { L: INC.SERIE_EX, st: INC.stats(INC.SERIE_EX) } : INC.tirerSerie(c, INC.hasard(P.tailles));
      zone.innerHTML = `<h3 class="cours-titre">${ex ? 'Vérifie : la série de l\'exemple' : 'Une autre série'}</h3><div class="ph-enonce"><p>${ex ? 'On pèse 5 fois le même objet :' : c.txt(t.L.length)}</p>${INC.ecrireSerie(t.L, c.dec)}<p class="er-petit">Valeurs en ${c.unite}. n = ${t.L.length}. ${ex ? '' : 'Efface d\'abord la série précédente !'}</p></div><div data-p></div><div data-b></div>`;
      INC.question(zone.querySelector('[data-p]'), { parties: INC.partiesSerie(t.st, { unite: c.unite, nom: c.gr, moy: c.moy, dec: c.dec }).slice(0, P.nbParties) }, { fin(p) {
        if (p) reussies++;
        const ok = reussies >= 2, b = zone.querySelector('[data-b]');
        if (ok) window.SOM.marquer({ fait: true });
        b.innerHTML = `<div class="${p ? 'callout-success' : 'callout'} er-retour ph-bilan"><p><b class="${p ? 'er-ok' : ''}">${p ? (ok ? 'Tu maîtrises ta calculatrice.' : 'Série réussie. Encore une pour être sûr.') : 'Réponse affichée : refais une série.'}</b></p></div>
          <div class="er-actions"><button type="button" class="${ok ? 'btn-secondary' : 'btn-primary'}" data-re>Une autre série →</button>${ok ? `<a class="btn-primary" style="text-decoration:none" href="${P.suite[0]}">${P.suite[1]}</a>` : ''}</div>`;
        b.querySelector('[data-re]').onclick = () => { serie(); zone.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
        setTimeout(() => b.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
      } }, 'cours');
    })();
  }

  Object.assign(INC, { pageExercices, pageCalculatrice });
})();
