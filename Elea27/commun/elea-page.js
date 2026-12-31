/* ============================================================
   Page d'une application mobile dans le lanceur Éléa (elea/lanceur.html)

   Ajouté dans les paquets fabriqués pour Éléa (Elea27/outil/mobile.py),
   jamais dans l'application d'origine. Premier script de chaque page de
   l'application dans le paquet (avant tout script qui lit le stockage) :
     <script src="../elea/elea-page.js" data-app="equations-physique-mobile"
             data-objet="EPM" data-prefixe="pm-"></script>

   Ce que fait ce script :
   - stockage (localStorage) : celui du lanceur, gardé par Éléa (ELEA.stockage) ;
     page ouverte hors du lanceur : stockage en mémoire, rien n'est écrit dans
     le navigateur (postes partagés) ;
   - masque la pastille « ⤓ Sauvegarde » du sommaire (la copie de secours
     n'a pas de sens : Éléa garde la progression) ;
   - ajoute un bouton plein écran : pastille « ⛶ Plein écran » dans le sommaire
     de l'ordinateur et dans la barre de titre de l'accueil (icône seule sur
     téléphone), bouton rond ⛶ à droite du bandeau du téléphone ; masqué
     quand le navigateur ne le permet pas (Safari sur iPhone) ;
   - donne à l'application les réglages du professeur (EPM.prof, lus par
     elea/elea-appli.js) et rappelle, dans les réglages, ce qui est noté.
   ============================================================ */
(function () {
  'use strict';

  const moi = document.currentScript;
  const APP = moi.dataset.app;
  const PX = moi.dataset.prefixe || 'pm-';         // préfixe des classes CSS de l'application (boutons du sommaire)
  let L = null;                                   // lanceur (fenêtre parente, même origine)
  try { if (window.parent !== window && window.parent.ELEA) L = window.parent.ELEA; } catch (e) { L = null; }

  /* ---------- Stockage ---------- */
  let stockage = L && L.stockage;
  if (!stockage) {
    // hors du lanceur : en mémoire
    const stock = new Map();
    stockage = {
      getItem: k => (stock.has(String(k)) ? stock.get(String(k)) : null),
      setItem: (k, v) => { stock.set(String(k), String(v)); },
      removeItem: k => { stock.delete(String(k)); },
      clear: () => { stock.clear(); },
      key: i => Array.from(stock.keys())[i] ?? null,
      get length() { return stock.size; },
    };
  }
  try { Object.defineProperty(window, 'localStorage', { value: stockage, configurable: true }); } catch (e) { /* tant pis : stockage du navigateur */ }

  /* ---------- Réglages du professeur ---------- */
  const OBJ = window[moi.dataset.objet] = window[moi.dataset.objet] || {};
  const P = L && L.prof;
  if (P) {
    OBJ.prof = P;
    // phrase en bas des réglages : celle de la page (la séance a la sienne), si l'élève peut changer quelque chose, puis ce qui est noté
    let note = 'Un changement de classe ou de compétences s’applique à la prochaine séance.';
    Object.defineProperty(OBJ, 'noteReglages', {
      configurable: true,
      get: () => ((P.classeLibre || P.choix === 'eleve' || P.entrainement ? note : '') + (P.classeLibre && P.notees ? ' Les compétences ajoutées par une classe suivante ne comptent pas dans ta note.' : '')).trim() || 'Ton professeur a fait les autres réglages.',
      set: v => { note = v; },
    });
  }

  /* ---------- Styles : pastille Sauvegarde masquée, boutons plein écran ---------- */
  const css = document.createElement('style');
  css.textContent = 'a.pm-reg[href$="#sauvegarde"], a.cn-reg[href$="#sauvegarde"] { display: none; }' +
    '.elea-pe-rond { font-size: 1.05rem; }' +
    '@media (max-width: 520px) { .elea-pe-haut .elea-pe-txt { display: none; } }';
  document.head.appendChild(css);

  /* ---------- Plein écran ---------- */
  const D = L ? null : document;                  // hors du lanceur : la page elle-même
  const possible = () => (L ? L.pleinEcranPossible() : !!(D.fullscreenEnabled || D.webkitFullscreenEnabled));
  const actif = () => (L ? L.enPleinEcran() : !!(D.fullscreenElement || D.webkitFullscreenElement));
  function basculer() {
    if (L) { L.pleinEcran(); return; }
    const e = D.documentElement;
    if (actif()) (D.exitFullscreen || D.webkitExitFullscreen).call(D);
    else if (e.requestFullscreen) e.requestFullscreen().catch(() => { /* refusé par le navigateur */ });
    else if (e.webkitRequestFullscreen) e.webkitRequestFullscreen();
  }
  // libellés des boutons selon l'état
  function majBoutons() {
    const oui = actif();
    document.querySelectorAll('.elea-pe').forEach(b => {
      const t = oui ? 'Quitter le plein écran' : 'Plein écran';
      b.innerHTML = '<span aria-hidden="true">⛶</span><span class="elea-pe-txt">' + t + '</span>';
      b.setAttribute('aria-label', t);
      b.setAttribute('aria-pressed', String(oui));
    });
    document.querySelectorAll('.elea-pe-rond').forEach(b => {
      b.setAttribute('aria-label', oui ? 'Quitter le plein écran' : 'Plein écran');
      b.setAttribute('aria-pressed', String(oui));
    });
  }
  function bouton(cls, html, label) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.innerHTML = html;
    if (label) b.setAttribute('aria-label', label);
    b.addEventListener('click', basculer);
    return b;
  }
  // ajoute les boutons dans le sommaire et le bandeau (reconstruits par l'application : on vérifie à chaque changement)
  function placer() {
    if (!possible()) return;
    const nav = document.getElementById('app-nav');
    if (!nav) return;
    let ajout = false;
    const pil = nav.querySelector('.pm-nav-pil, .cn-nav-pil');
    if (pil && !pil.querySelector('.elea-pe')) { pil.appendChild(bouton('som-pilule ' + PX + 'reg elea-pe', '')); ajout = true; }
    const haut = nav.querySelector('.app-topbar');               // accueil : barre de titre seule
    if (haut && !haut.querySelector('.elea-pe')) { haut.appendChild(bouton('som-pilule ' + PX + 'reg elea-pe elea-pe-haut', '')); ajout = true; }
    const barre = nav.querySelector('.som-barre');
    if (barre && !barre.querySelector('.elea-pe-rond')) { barre.appendChild(bouton(PX + 'reg-rond elea-pe-rond', '<span aria-hidden="true">⛶</span>', 'Plein écran')); ajout = true; }
    if (ajout) majBoutons();
  }
  document.addEventListener('DOMContentLoaded', () => {
    placer();
    new MutationObserver(placer).observe(document.body, { childList: true, subtree: true });
  });
  if (L) {
    const fin = L.surPleinEcran(majBoutons);
    addEventListener('pagehide', fin);
  } else {
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, majBoutons));
  }
})();
