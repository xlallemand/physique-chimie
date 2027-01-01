/* ============================================================
   Présentation des applications : navigation du diaporama
   ------------------------------------------------------------
   Les diapos sont écrites dans index.html, dans l'ordre de la présentation :
     <section class="diapo" data-cle="accueil" data-groupe="Ouverture" data-titre="Accueil">
   Ajouter, retirer ou déplacer une section suffit : le menu, la numérotation
   et la barre d'avancement se construisent d'après elles.

   Navigation : menu, boutons ← →, clavier (← → Espace, Page précédente et suivante
   des télécommandes, Début, Fin, F plein écran, M menu), balayage au doigt.
   Adresse : index.html#/<cle> ouvre la diapo <cle> ; le retour arrière fonctionne.
   Plein écran : bouton commun (assets/plein-ecran.js) ; la barre se cache
   quand la souris ne bouge plus.
   ============================================================ */
(function () {
  'use strict';
  const H = document.documentElement;
  const diapos = [...document.querySelectorAll('.diapo')];
  const menu = document.getElementById('menu'), scene = document.getElementById('scene'), voile = document.getElementById('voile');
  const bPrec = document.getElementById('prec'), bSuiv = document.getElementById('suiv'), bMenu = document.getElementById('b-menu');
  const large = matchMedia('(min-width: 900px)');
  let i = -1;

  /* ---------- Menu : un groupe par partie de la présentation ---------- */
  let groupe = null;
  diapos.forEach((d, k) => {
    if (!groupe || groupe.dataset.nom !== d.dataset.groupe) {
      groupe = document.createElement('section');
      groupe.className = 'pr-groupe'; groupe.dataset.nom = d.dataset.groupe;
      const t = document.createElement('h3'); t.textContent = d.dataset.groupe;
      groupe.appendChild(t); menu.appendChild(groupe);
    }
    const a = document.createElement('a'), n = document.createElement('span');
    a.className = 'pr-lien'; a.href = '#/' + d.dataset.cle;
    n.textContent = k + 1;
    a.append(n, d.dataset.titre);
    groupe.appendChild(a);
    d.setAttribute('aria-label', 'Diapo ' + (k + 1) + ' : ' + d.dataset.titre);
  });
  const liens = [...menu.querySelectorAll('.pr-lien')];

  /* ---------- Taille des diapos : 1rem = 1/80 de la largeur ou 1/45 de la hauteur ---------- */
  function tailler() {
    H.style.fontSize = large.matches ? Math.min(scene.clientWidth / 80, scene.clientHeight / 45) + 'px' : '';
  }

  /* ---------- Affichage d'une diapo ---------- */
  function afficher(k) {
    k = Math.max(0, Math.min(diapos.length - 1, k));
    if (k === i) return;
    i = k;
    const d = diapos[i];
    diapos.forEach((x, j) => x.classList.toggle('ici', j === i));
    liens.forEach((a, j) => { if (j === i) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    menu.querySelectorAll('.pr-groupe').forEach(g => g.classList.toggle('ici', g.dataset.nom === d.dataset.groupe));
    document.getElementById('num').textContent = (i + 1) + '\u00a0/\u00a0' + diapos.length;
    document.getElementById('ou').textContent = d.dataset.groupe + ' · ' + d.dataset.titre;
    document.getElementById('avance').style.width = 100 * (i + 1) / diapos.length + '%';
    document.title = d.dataset.titre + ' — Présentation des applications';
    bPrec.disabled = i === 0; bSuiv.disabled = i === diapos.length - 1;
    liens[i].scrollIntoView({ block: 'nearest' });
    window.scrollTo(0, 0);
  }
  const indice = () => diapos.findIndex(d => '#/' + d.dataset.cle === location.hash);
  // affichage immédiat : deux appuis rapprochés avancent bien de deux diapos (hashchange arrive après coup)
  const aller = k => { if (diapos[k] && k !== i) { location.hash = '/' + diapos[k].dataset.cle; afficher(k); } };
  addEventListener('hashchange', () => { fermer(); afficher(Math.max(0, indice())); });

  /* ---------- Menu : colonne de gauche, ou panneau par-dessus (téléphone, plein écran) ---------- */
  const enPlein = () => H.classList.contains('pe-actif');
  const visible = () => H.classList.contains('menu-dessus') || (large.matches && !enPlein() && !H.classList.contains('sans-menu'));
  const suivreMenu = () => bMenu.setAttribute('aria-expanded', visible() ? 'true' : 'false');
  function fermer() { H.classList.remove('menu-dessus'); voile.hidden = true; suivreMenu(); }
  function basculerMenu() {
    if (large.matches && !enPlein()) { H.classList.toggle('sans-menu'); tailler(); suivreMenu(); return; }
    const on = H.classList.toggle('menu-dessus');
    voile.hidden = !on; suivreMenu();
    if (on) liens[i].scrollIntoView({ block: 'center' });
  }
  bMenu.addEventListener('click', basculerMenu);
  voile.addEventListener('click', fermer);
  menu.addEventListener('click', e => { if (e.target.closest('.pr-lien')) fermer(); });

  /* ---------- Plein écran ---------- */
  let minuterie;   // déclarée avant le bouton : surChange est appelé dès sa création
  const bPlein = window.PLEIN.bouton({ ou: document.getElementById('barre'), surChange() { fermer(); tailler(); reveiller(); } });
  // la barre réapparaît au moindre mouvement, puis se cache
  function reveiller() {
    H.classList.remove('repos'); clearTimeout(minuterie);
    if (enPlein() && large.matches) minuterie = setTimeout(() => { if (!H.classList.contains('menu-dessus')) H.classList.add('repos'); }, 2500);
  }
  ['mousemove', 'pointerdown', 'focusin'].forEach(t => addEventListener(t, reveiller));

  /* ---------- Fenêtres volantes : <button data-fenetre="id"> ouvre <dialog id="id"> ---------- */
  const fenetres = [...document.querySelectorAll('dialog.fenetre')];
  document.querySelectorAll('[data-fenetre]').forEach(b => b.addEventListener('click', () => {
    const f = document.getElementById(b.dataset.fenetre);
    if (f.showModal) f.showModal(); else f.setAttribute('open', '');   // navigateur ancien : sans voile
  }));
  const fermerFenetre = f => { if (f.close) f.close(); else f.removeAttribute('open'); };
  // croix, ou clic à côté de la fenêtre (Échap : géré par le navigateur)
  fenetres.forEach(f => f.addEventListener('click', e => { if (e.target === f || e.target.closest('.fermer')) fermerFenetre(f); }));
  addEventListener('hashchange', () => fenetres.forEach(f => { if (f.open) fermerFenetre(f); }));

  /* ---------- Boutons, clavier, doigt ---------- */
  bPrec.addEventListener('click', () => aller(i - 1));
  bSuiv.addEventListener('click', () => aller(i + 1));
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.altKey || e.metaKey || fenetres.some(f => f.open)) return;   // fenêtre ouverte : les diapos ne bougent pas
    const surBouton = /^(A|BUTTON)$/.test(document.activeElement && document.activeElement.tagName);
    const vers = { ArrowRight: i + 1, PageDown: i + 1, ArrowLeft: i - 1, PageUp: i - 1, Home: 0, End: diapos.length - 1 }[e.key];
    if (vers !== undefined) { e.preventDefault(); aller(vers); }
    else if (e.key === ' ' && !surBouton && large.matches) { e.preventDefault(); aller(i + (e.shiftKey ? -1 : 1)); }
    else if (e.key === 'f' || e.key === 'F') { if (bPlein) bPlein.click(); }
    else if (e.key === 'm' || e.key === 'M') basculerMenu();
    else if (e.key === 'Escape') fermer();
  });
  // balayage horizontal
  let depart = null;
  scene.addEventListener('touchstart', e => {
    const t = e.touches[0];
    depart = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
  }, { passive: true });
  scene.addEventListener('touchend', e => {
    if (!depart) return;
    const t = e.changedTouches[0], dx = t.clientX - depart.x, dy = t.clientY - depart.y;
    depart = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) aller(i + (dx < 0 ? 1 : -1));
  }, { passive: true });

  addEventListener('resize', tailler);
  large.addEventListener('change', () => { fermer(); tailler(); });
  tailler();
  afficher(Math.max(0, indice()));
  suivreMenu();
})();
