/* ============================================================
   Lanceur SCORM 1.2 d'une application mobile (suivi par compétences)
   dans une seule activité « Paquetage SCORM » d'Éléa (Moodle).

   Ajouté dans les paquets fabriqués pour Éléa (Elea27/outil/mobile.py),
   jamais dans l'application d'origine. Page lancée par l'activité :
   elea/lanceur.html, qui définit window.ELEA_CONFIG puis charge ce script :
     {
       app: 'equations-physique-mobile',          préfixe des clés de stockage de l'application
       page: '../equations-physique-mobile/index.html',   accueil de l'application (cadre)
       titre: 'Équations en physique',
       classes: [['2de', '2de'], …], defaut: '2de',       niveaux ; niveau tant que le professeur n'a rien réglé
       familles: [{ id: 'MU', obj: 'C1-Produits-et-quotients', nom }, …],   grandes compétences
       comps: [{ id: 'MU1', f: 'MU', classe: '2de', titre }, …],            toutes les compétences
       modules: [['d', 'decouverte', nom, explication], …],                 ce que le professeur peut masquer
       themes: [{ id, nom, familles: ['PU'] }, …],                          (facultatif) thèmes à noter d'un geste
       entrainement: true,      (facultatif) séances notées sur les compétences notées, entraînement sans note sur le reste
       poids: 'comp',           (facultatif) chaque compétence compte autant ; sinon chaque famille compte autant
       succes: [{ id: 'regulier', obj: 'S01-Regulier', nom }, …],
       nbOcc: 10,      questions prises en compte par compétence (les dernières, comme « Mon suivi »)
       minOcc: 4,      questions pour une compétence maîtrisée (statut « maîtrisée » de l'application)
       pleine: 4       questions à partir desquelles le taux de réussite n'est plus réduit
     }

   Réglages du professeur (elea/elea-reglages.js, objet REG) : lus dans la description de
   l'activité à chaque ouverture, gardés avec la progression de l'élève au cas où Éléa ne
   répondrait pas la fois suivante, et donnés à l'application (EPM.prof, CN.prof…, elea/elea-page.js).
   Le professeur, lui, arrive sur le panneau des réglages ; « Essayer comme un élève » ouvre
   l'application avec les réglages affichés, même pas encore enregistrés.

   Pourquoi un lanceur : l'application a plusieurs pages (accueil, séance,
   suivi, fiches…). Le lecteur SCORM de Moodle recharge les données du
   serveur à chaque LMSInitialize : un changement de page dans le SCO ferait
   perdre ce qui vient d'être enregistré. Le lanceur reste ouvert pendant
   toute l'activité, garde la connexion SCORM et le stockage, et affiche les
   pages de l'application dans un cadre (même origine).

   Ce que fait le lanceur :
   - stockage de l'application (localStorage remplacé dans chaque page par
     ELEA.stockage, elea/elea-page.js) : en mémoire, rien n'est écrit dans le
     navigateur (postes partagés) ; gardé par Éléa d'une séance à l'autre
     dans cmi.suspend_data (format compact, 4 096 caractères au plus) ;
   - note de l'activité (carnet), selon les réglages du professeur :
       « compétences » : moyenne des notes des grandes compétences (familles ; poids 'comp' :
         selon leur nombre de compétences notées), sur les compétences notées ; note d'une compétence = taux de réussite de ses 10 dernières
         questions × min(nombre de questions, 4) / 4 ; meilleure note gardée, recalculée
         si le professeur change les compétences notées ;
       « séances » : moyenne des N meilleures séances ;
     elle n'est envoyée que quand les séances demandées sont faites (N, 0 : tout de suite) ;
   - suivi du professeur (rapport « Objectifs » de l'activité) :
       C1-…, C2-… : grandes compétences, score = note sur 20 (la meilleure),
                    statut : not attempted (rien fait, ou aucune compétence notée), incomplete,
                    passed (toutes ses compétences notées maîtrisées en ce moment) ;
       S01-…      : succès, score = niveau (0 aucun, 1 bronze, 2 argent,
                    3 or, 4 platine), statut : not attempted (0), incomplete
                    (1 à 3), passed (platine) ;
       T1-Seances-terminees : score = nombre de séances, passed quand le compte est bon ;
   - statut de l'activité toujours « incomplete » : Moodle ne rouvre jamais
     l'activité en « révision » et garde la même tentative (suivi continu) ;
   - plein écran (ELEA.pleinEcran) : tout le lanceur, depuis un bouton des pages ;
   - hors d'Éléa (pas d'API SCORM), l'application fonctionne sans rien garder.
   ============================================================ */
(function () {
  'use strict';

  const CFG = window.ELEA_CONFIG;
  const APP = CFG.app, PRE = APP + '-';
  const NB_OCC = CFG.nbOcc || 10, MIN_OCC = CFG.minOcc || 4, PLEINE = CFG.pleine || 4;
  const LIMITE = 4000;                    // cmi.suspend_data : 4 096 caractères au plus en SCORM 1.2 strict
  const debut = Date.now();
  const NB_SEANCES = 20;                  // meilleures notes de séance gardées (autant que de séances demandées au plus)
  let O = REG.defaut(CFG.defaut);         // réglages du professeur, lus avant d'ouvrir l'application

  /* =====================================================================
     Stockage en mémoire (partagé par toutes les pages du cadre)
     ===================================================================== */
  const stock = new Map();
  let sale = false, minuteur = null;
  const stockage = {
    getItem: k => (stock.has(String(k)) ? stock.get(String(k)) : null),
    setItem: (k, v) => { stock.set(String(k), String(v)); modifie(String(k)); },
    removeItem: k => { stock.delete(String(k)); modifie(String(k)); },
    clear: () => { stock.clear(); modifie(''); },
    key: i => Array.from(stock.keys())[i] ?? null,
    get length() { return stock.size; },
  };
  // une clé de l'application a changé : Éléa est mis à jour peu après (plusieurs écritures groupées)
  function modifie(k) {
    if (k && k.indexOf(PRE) !== 0) return;
    sale = true;
    clearTimeout(minuteur);
    minuteur = setTimeout(synchroniser, 400);
  }
  const lireJSON = k => { try { return JSON.parse(stock.get(k)); } catch (e) { return null; } };

  /* =====================================================================
     Format compact de cmi.suspend_data
     { v: 1, m: { <famille>: meilleure note }, k: { <suffixe>: valeur }   autres clés de l'application
       g: signature des compétences notées qui ont donné ces meilleures notes, p: code des réglages du professeur
       e: test de positionnement { t: thèmes faits, a: compétences acquises } : 'PU1tttttt,…' (secondes, base 36)
       q: séances terminées { n: nombre, t: date de la dernière (secondes, base 36), h: 'note,note,…' les meilleures }
       s: suivi   { t: T0, r: { <comp>: 'ttttttO…' }, n: 'ttttttXnote,…' }
                  t : secondes depuis T0 en base 36 sur 6 caractères ; O : 0, 1 ou 2 (ok × 2) ; X : type de note
       u: succès  { c, j: 'jjj…', e: { <ensemble>: [ids] ou '~jjj…' }, o: { <succès>: 't,t,t,t' } }
                  jjj : jour (depuis le 1er janvier 2020) en base 36 sur 3 caractères ; t : secondes en base 36, 0 sinon }
     ===================================================================== */
  const b36 = (n, l) => { const s = Math.max(0, Math.round(n)).toString(36); return l ? s.padStart(l, '0') : s; };
  const de36 = s => parseInt(s, 36) || 0;
  const J0 = Date.UTC(2020, 0, 1);
  const estJour = x => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x);
  const jourVers = j => b36((Date.UTC(+j.slice(0, 4), +j.slice(5, 7) - 1, +j.slice(8, 10)) - J0) / 864e5, 3);
  function jourDepuis(s) {
    const d = new Date(J0 + de36(s) * 864e5), deux = n => String(n).padStart(2, '0');
    return d.getUTCFullYear() + '-' + deux(d.getUTCMonth() + 1) + '-' + deux(d.getUTCDate());
  }
  const joursVers = l => l.filter(estJour).map(jourVers).join('');
  const joursDepuis = s => (s.match(/.{3}/g) || []).map(jourDepuis);

  function empaqueterSuivi(v, nbNotes, nbOcc) {
    if (!v || typeof v !== 'object') return null;
    const r = {}, notes = (Array.isArray(v.notes) ? v.notes : []).filter(x => Array.isArray(x) && x.length === 3).slice(-nbNotes);
    let t0 = Infinity;
    const L = {};
    Object.keys(v.r || {}).forEach(id => {
      const l = (Array.isArray(v.r[id]) ? v.r[id] : []).filter(x => Array.isArray(x) && x.length === 2).slice(-nbOcc);
      if (l.length) { L[id] = l; l.forEach(x => { t0 = Math.min(t0, x[0]); }); }
    });
    notes.forEach(x => { t0 = Math.min(t0, x[0]); });
    if (t0 === Infinity) t0 = Date.now();
    const T0 = Math.floor(t0 / 1000);
    const t = x => b36(Math.floor(x / 1000) - T0, 6);
    Object.keys(L).forEach(id => { r[id] = L[id].map(x => t(x[0]) + Math.round(x[1] * 2)).join(''); });
    const n = notes.map(x => t(x[0]) + String(x[1]).charAt(0) + x[2]).join(',');
    return { t: b36(T0), r, n };
  }
  function deballerSuivi(p) {
    const T0 = de36(p.t), s = { v: 1, r: {}, notes: [] };
    const t = c => (T0 + de36(c)) * 1000;
    Object.keys(p.r || {}).forEach(id => {
      s.r[id] = (String(p.r[id]).match(/.{7}/g) || []).map(e => [t(e.slice(0, 6)), (+e.charAt(6)) / 2]);
    });
    String(p.n || '').split(',').filter(Boolean).forEach(e => { s.notes.push([t(e.slice(0, 6)), e.charAt(6), parseFloat(e.slice(7))]); });
    return s;
  }
  function empaqueterSucces(v, nbJours) {
    if (!v || typeof v !== 'object') return null;
    const e = {}, o = {};
    Object.keys(v.e || {}).forEach(k => {
      const l = Array.isArray(v.e[k]) ? v.e[k] : [];
      e[k] = l.length && l.every(estJour) ? '~' + joursVers(l.slice(-nbJours)) : l;
    });
    Object.keys(v.o || {}).forEach(k => {
      if (Array.isArray(v.o[k])) o[k] = v.o[k].map(x => (x ? b36(x / 1000) : '0')).join(',');
    });
    return { c: v.c || {}, j: joursVers((Array.isArray(v.j) ? v.j : []).slice(-nbJours)), e, o };
  }
  function deballerSucces(p) {
    const s = { v: 1, c: p.c || {}, j: joursDepuis(String(p.j || '')), e: {}, o: {} };
    Object.keys(p.e || {}).forEach(k => {
      const x = p.e[k];
      s.e[k] = typeof x === 'string' && x.charAt(0) === '~' ? joursDepuis(x.slice(1)) : (Array.isArray(x) ? x : []);
    });
    Object.keys(p.o || {}).forEach(k => { s.o[k] = String(p.o[k]).split(',').map(x => de36(x) * 1000); });
    return s;
  }
  // réglages de l'élève (compétences cochées) et test de positionnement (compétences acquises, dates) : identifiants à la suite
  function empaqueterReglages(v) {
    if (!v || typeof v !== 'object' || !v.comps || typeof v.comps !== 'object') return v;
    return Object.assign({}, v, { comps: Object.keys(v.comps).filter(id => v.comps[id] === true).join() });
  }
  function deballerReglages(v) {
    if (!v || typeof v.comps !== 'string') return v;
    const c = {};
    v.comps.split(',').filter(Boolean).forEach(id => { c[id] = true; });
    return Object.assign({}, v, { comps: c });
  }
  const datesVers = o => Object.keys(o || {}).map(k => k + b36(o[k] / 1000, 6)).join();
  function datesDepuis(s) { const o = {}; String(s || '').split(',').filter(Boolean).forEach(x => { o[x.slice(0, -6)] = de36(x.slice(-6)) * 1000; }); return o; }
  // tout le stockage de l'application en une chaîne ; si c'est trop long, on garde moins d'historique
  // (notes des séances, jours d'activité), puis la séance interrompue est oubliée, puis des questions anciennes :
  // les niveaux de succès et les meilleures notes obtenus sont toujours gardés
  function empaqueter() {
    const essais = [[20, 400], [10, 150], [5, 60], [3, 20], [3, 20, true], [3, 10, true, 7], [3, 5, true, 5]];
    let txt = '';
    for (const [nbNotes, nbJours, sansCours, nbOcc] of essais) {
      const P = { v: 1, m: meilleures, k: {}, g: signature(), p: REG.versCode(O).slice(17, -2), q: { n: seances.n, t: b36(seances.t), h: seances.h.join(',') } };
      stock.forEach((val, cle) => {
        if (cle.indexOf(PRE) !== 0) return;
        const suf = cle.slice(PRE.length);
        let v;
        try { v = JSON.parse(val); } catch (e) { v = val; }
        if (sansCours && suf === 'encours') return;
        if (suf === 'suivi') P.s = empaqueterSuivi(v, nbNotes, nbOcc || NB_OCC);
        else if (suf === 'succes') P.u = empaqueterSucces(v, nbJours);
        else if (suf === 'reglages') P.k[suf] = empaqueterReglages(v);
        else if (suf === 'test' && v && typeof v === 'object') P.e = { t: datesVers(v.themes), a: datesVers(v.acquis) };
        else P.k[suf] = v;
      });
      txt = JSON.stringify(P);
      if (txt.length <= LIMITE) break;
    }
    return txt;
  }
  const garde = { signature: null, code: null };          // ce que contenait la progression de l'élève
  function deballer(txt) {
    let P;
    try { P = JSON.parse(txt); } catch (e) { return; }
    if (!P || P.v !== 1) return;
    if (typeof P.g === 'string') garde.signature = P.g;
    if (typeof P.p === 'string') garde.code = '[[reglages-appli ' + P.p + ']]';
    if (P.q && typeof P.q === 'object') {
      seances.n = +P.q.n || 0; seances.t = de36(P.q.t);
      seances.h = String(P.q.h || '').split(',').filter(Boolean).map(Number).filter(x => !isNaN(x));
    }
    Object.keys(P.k || {}).forEach(suf => { const v = suf === 'reglages' ? deballerReglages(P.k[suf]) : P.k[suf]; stock.set(PRE + suf, typeof v === 'string' ? v : JSON.stringify(v)); });
    if (P.e) stock.set(PRE + 'test', JSON.stringify({ themes: datesDepuis(P.e.t), acquis: datesDepuis(P.e.a) }));
    if (P.s) stock.set(PRE + 'suivi', JSON.stringify(deballerSuivi(P.s)));
    if (P.u) stock.set(PRE + 'succes', JSON.stringify(deballerSucces(P.u)));
    if (P.m && typeof P.m === 'object') Object.keys(P.m).forEach(f => { if (typeof P.m[f] === 'number') meilleures[f] = Math.max(meilleures[f] || 0, P.m[f]); });
  }

  /* =====================================================================
     Notes des grandes compétences, niveaux des succès
     ===================================================================== */
  const meilleures = {};                  // meilleure note de chaque famille (jamais en baisse, à compétences notées inchangées)
  const seances = { n: 0, t: 0, h: [] };  // séances terminées : nombre, date de la dernière, meilleures notes
  // compétences notées (note des séances : les compétences proposées, pour le rapport « Objectifs »)
  const notees = () => (O.note === 'comp' || CFG.entrainement ? O.notees : O.comps);
  // signature courte de la liste des compétences notées
  const signature = () => { let h = 7; notees().slice().sort().join().split('').forEach(c => { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return h.toString(36); };
  // séances terminées depuis le dernier compte (notes ajoutées au suivi par l'application)
  function compterSeances() {
    const s = lireJSON(PRE + 'suivi') || {};
    let der = seances.t;
    (Array.isArray(s.notes) ? s.notes : []).forEach(x => {
      const t = Array.isArray(x) ? Math.floor(x[0] / 1000) : 0;
      if (t <= seances.t || typeof x[2] !== 'number' || x[1] === 'e') return;   // 'e' : entraînement sans note
      seances.n++; seances.h.push(x[2]); der = Math.max(der, t);
    });
    seances.t = der;
    seances.h.sort((a, b) => b - a).splice(NB_SEANCES);
    return seances;
  }
  // note de l'activité (null : pas encore)
  function noteActivite(F) {
    const s = compterSeances();
    if (s.n < O.seances) return null;
    if (O.note === 'seances') return s.n ? arrondi(s.h.slice(0, O.seances).reduce((a, x) => a + x, 0) / O.seances) : null;
    const L = F.filter(x => x.nb);
    const poids = x => (CFG.poids === 'comp' ? x.nb : 1);
    return L.some(x => x.statut !== 'not attempted') ? arrondi(L.reduce((a, x) => a + poids(x) * x.note, 0) / L.reduce((a, x) => a + poids(x), 0)) : null;
  }
  const arrondi = x => Math.round(x * 10) / 10;
  function etatFamilles() {
    const s = lireJSON(PRE + 'suivi') || {}, r = s.r || {}, N = notees();
    return CFG.familles.map(f => {
      const L = CFG.comps.filter(c => c.f === f.id && N.indexOf(c.id) >= 0);
      let somme = 0, vues = 0, maitrisees = 0;
      L.forEach(c => {
        const l = (Array.isArray(r[c.id]) ? r[c.id] : []).slice(-NB_OCC);
        const n = l.length, taux = n ? l.reduce((a, x) => a + (+x[1] || 0), 0) / n : 0;
        somme += taux * Math.min(n, PLEINE) / PLEINE;
        if (n) vues++;
        if (n >= MIN_OCC && taux >= 0.8) maitrisees++;
      });
      const note = L.length ? arrondi(20 * somme / L.length) : 0;
      meilleures[f.id] = Math.max(meilleures[f.id] || 0, note);
      return { f, nb: L.length, note: meilleures[f.id], statut: !vues ? 'not attempted' : maitrisees === L.length ? 'passed' : 'incomplete' };
    });
  }
  function niveauxSucces() {
    const s = lireJSON(PRE + 'succes') || {}, o = s.o || {};
    return CFG.succes.map(x => ({ x, niv: Array.isArray(o[x.id]) ? o[x.id].filter(t => t > 0).length : 0 }));
  }

  /* =====================================================================
     API SCORM 1.2 : fenêtre parente (lecteur Moodle) ou fenêtre ouvrante
     ===================================================================== */
  function chercherAPI(w) {
    for (let n = 0; w && n < 10; n++) {
      try { if (w.API) return w.API; } catch (e) { return null; }   // fenêtre d'une autre origine
      if (w.parent === w) break;
      w = w.parent;
    }
    return null;
  }
  const api = chercherAPI(window.parent !== window ? window.parent : null) || (window.opener ? chercherAPI(window.opener) : null);
  let actif = false;
  const lire = e => (actif ? String(api.LMSGetValue(e)) : '');
  const ecrits = {};                      // dernières valeurs transmises : on n'envoie que ce qui change
  function ecrire(e, v) {
    if (!actif || ecrits[e] === String(v)) return true;
    const ok = String(api.LMSSetValue(e, String(v))) === 'true';
    if (ok) ecrits[e] = String(v);
    return ok;
  }

  if (api) {
    actif = String(api.LMSInitialize('')) === 'true';
    const statut = lire('cmi.core.lesson_status');
    if (statut === '' || statut === 'not attempted') ecrire('cmi.core.lesson_status', 'incomplete');
    deballer(lire('cmi.suspend_data'));
  }
  // meilleures notes déjà transmises (objectifs), au cas où la progression aurait été perdue
  function meilleuresTransmises() {
    const nb = parseInt(lire('cmi.objectives._count'), 10) || 0;
    for (let i = 0; i < nb; i++) {
      const id = lire('cmi.objectives.' + i + '.id'), f = CFG.familles.find(x => x.obj === id);
      const s = parseFloat(lire('cmi.objectives.' + i + '.score.raw'));
      if (f && !isNaN(s)) meilleures[f.id] = Math.max(meilleures[f.id] || 0, s);
    }
  }
  // réglages du professeur appliqués à la progression de l'élève
  function appliquer(o) {
    const avant = garde.code && REG.depuisCode(garde.code);
    O = o;
    // autres compétences notées : les meilleures notes sont recalculées
    if (garde.signature !== null && garde.signature !== signature()) Object.keys(meilleures).forEach(f => { delete meilleures[f]; });
    // tout autre chose à noter (autre thème) : les séances déjà faites ne comptent plus
    if (CFG.entrainement && avant && avant.notees.every(id => o.notees.indexOf(id) < 0)) { compterSeances(); seances.n = 0; seances.h = []; }
    garde.signature = signature();
    garde.code = REG.versCode(o);
    // la classe de l'élève est celle du professeur : à la première ouverture, si le professeur en change, ou s'il ne laisse pas le choix
    const r = lireJSON(PRE + 'reglages') || {};
    if (CFG.classes.length > 1 && (!r.classe || !o.classeLibre || (avant && avant.classe !== o.classe))) {
      r.classe = o.classe;
      stock.set(PRE + 'reglages', JSON.stringify(r));
    }
    compterSeances();
  }

  // envoie à Éléa : objectifs (grandes compétences puis succès), note de l'activité, stockage
  function synchroniser() {
    clearTimeout(minuteur);
    if (!actif || !sale) return;
    sale = false;
    const F = etatFamilles(), S = niveauxSucces();
    // objectifs : toujours dans le même ordre (index fixes : les nouveaux s'ajoutent à la fin)
    let i = 0;
    const objectif = (id, score, max, statut) => {
      const p = 'cmi.objectives.' + (i++) + '.';
      ecrire(p + 'id', id);
      ecrire(p + 'score.min', 0);
      ecrire(p + 'score.max', max);
      ecrire(p + 'score.raw', score);
      ecrire(p + 'status', statut);
    };
    F.forEach(x => objectif(x.f.obj, x.note, 20, x.statut));
    S.forEach(x => objectif(x.x.obj, x.niv, 4, x.niv === 0 ? 'not attempted' : x.niv === 4 ? 'passed' : 'incomplete'));
    const note = noteActivite(F), n = Math.min(100, seances.n);
    objectif('T1-Seances-terminees', n, 100, !n ? 'not attempted' : O.seances && n >= O.seances ? 'passed' : 'incomplete');
    // note de l'activité (selon les réglages du professeur, quand les séances demandées sont faites)
    if (note !== null) {
      ecrire('cmi.core.score.min', 0);
      ecrire('cmi.core.score.max', 20);
      ecrire('cmi.core.score.raw', note);
    }
    ecrire('cmi.suspend_data', empaqueter());
    api.LMSCommit('');
  }

  // durée de la séance au format SCORM 1.2 (HH:MM:SS)
  const deux = n => String(n).padStart(2, '0');
  function duree(ms) {
    const s = Math.round(ms / 1000);
    return `${deux(Math.floor(s / 3600))}:${deux(Math.floor(s / 60) % 60)}:${deux(s % 60)}`;
  }
  // fin de séance (bouton « Quitter l'activité » d'Éléa, fermeture de la page)
  let fini = false;
  function quitter() {
    if (!actif || fini) return;
    fini = true;
    synchroniser();
    ecrire('cmi.core.session_time', duree(Date.now() - debut));
    ecrire('cmi.core.exit', 'suspend');                 // l'activité reprend où elle en était
    api.LMSFinish('');
  }
  addEventListener('pagehide', quitter);
  addEventListener('beforeunload', quitter);

  /* =====================================================================
     Plein écran (tout le lanceur, cadre de l'application compris)
     ===================================================================== */
  const D = document;
  const enPleinEcran = () => !!(D.fullscreenElement || D.webkitFullscreenElement);
  const pleinEcranPossible = () => !!(D.fullscreenEnabled || D.webkitFullscreenEnabled);
  function pleinEcran() {
    const e = D.documentElement;
    if (enPleinEcran()) (D.exitFullscreen || D.webkitExitFullscreen).call(D);
    else if (e.requestFullscreen) e.requestFullscreen().catch(() => { /* refusé par le navigateur */ });
    else if (e.webkitRequestFullscreen) e.webkitRequestFullscreen();
  }
  const ecoutesPE = [];
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => D.addEventListener(ev, () => ecoutesPE.forEach(fn => { try { fn(enPleinEcran()); } catch (e) { /* page du cadre déjà quittée */ } })));

  /* =====================================================================
     Réglages du professeur donnés à l'application (EPM.prof : modules/epm.js)
     ===================================================================== */
  const ensemble = l => { const s = {}; l.forEach(id => { s[id] = true; }); return s; };
  // ce que l'élève doit faire et comment il est noté (accueil et séances)
  function travail() {
    const N = O.seances, n = compterSeances().n, P = REG.pluriel;
    // application avec entraînement : ce qui est noté, et ce qui ne compte pas
    if (CFG.entrainement) {
      const libre = REG.avecEntrainement(O), s = (n1, mot) => n1 + (n1 > 1 ? ' séances' : ' séance') + (mot ? (n1 > 1 ? ' notées' : ' notée') : '');
      const nom = REG.toutes(O) ? 'toutes les compétences' : REG.nomNotees(O) ? '<b>' + REG.nomNotees(O) + '</b>' : O.modules.suivi && O.notees.length < O.comps.length ? 'les compétences marquées « notée » dans Mon suivi' : P(O.notees.length, 'compétence');
      return '<b>Ton travail.</b> ' + (N ? 'Séances' + (libre ? ' notées' : '') + ' terminées : <b>' + Math.min(n, N) + ' / ' + N + '</b>' + (n >= N ? ' ✓' : '') + '. ' : '') +
        'Ta note : ' + (O.note === 'seances' ? (N > 1 ? 'la moyenne de tes ' + s(N, libre).replace(' ', ' meilleures ') : 'ta meilleure séance' + (libre ? ' notée' : '')) + ', sur ' + nom + '.' : 'ta réussite sur ' + nom + ', la meilleure est gardée.') +
        (N && n < N ? ' Elle arrive quand tu as terminé ' + s(N, libre) + '.' : '') + (libre ? ' L’entraînement ne compte pas.' : '');
    }
    const compte = N ? 'Séances terminées : <b>' + Math.min(n, N) + ' / ' + N + '</b>' + (n >= N ? ' ✓' : '') + '. ' : '';
    const notees = O.notees.length === O.comps.length ? 'les compétences' : O.modules.suivi ? 'les compétences marquées « notée » dans Mon suivi' : P(O.notees.length, 'compétence');
    const regle = O.note === 'seances' ? 'Ta note : ' + (N > 1 ? 'la moyenne de tes ' + N + ' meilleures séances' : 'ta meilleure séance') + '.'
      : 'Ta note : ta réussite sur ' + notees + ', la meilleure est gardée.';
    return '<b>Ton travail.</b> ' + compte + regle + (N && n < N ? ' Elle arrive quand tu as terminé ' + P(N, 'séance') + '.' : '');
  }
  const pourAppli = () => ({
    classe: O.classe, classeLibre: O.classeLibre, comps: ensemble(O.comps),
    notees: O.note === 'comp' || CFG.entrainement ? ensemble(O.notees) : null,
    note: O.note, entrainement: REG.avecEntrainement(O),
    choix: O.choix, nb: O.nb, diff: O.diff, aides: Object.assign({}, O.aides), modules: Object.assign({}, O.modules), travail,
  });

  window.ELEA = {
    stockage, get prof() { return pourAppli(); }, get reglages() { return O; }, pleinEcran, enPleinEcran, pleinEcranPossible,
    // une page du cadre suit le plein écran (elle se désinscrit en partant)
    surPleinEcran: fn => { ecoutesPE.push(fn); return () => { const k = ecoutesPE.indexOf(fn); if (k >= 0) ecoutesPE.splice(k, 1); }; },
  };

  /* ---------- L'application dans son cadre, ou le panneau du professeur ---------- */
  const zone = D.getElementById('lanceur');
  function ouvrir(essai) {
    zone.innerHTML = '';
    // professeur : barre pour revenir aux réglages
    if (essai) {
      const barre = D.createElement('div');
      barre.className = 'epr-barre';
      barre.innerHTML = '<span>Essai : ce que voit un élève</span>';
      const b = D.createElement('button');
      b.type = 'button'; b.className = 'btn-small'; b.textContent = '⚙ Réglages du professeur';
      b.addEventListener('click', essai);
      barre.appendChild(b);
      zone.appendChild(barre);
    }
    const f = D.createElement('iframe');
    f.id = 'appli';
    f.title = CFG.titre;
    f.setAttribute('allow', 'fullscreen');
    f.src = CFG.page;
    zone.appendChild(f);
  }
  // o : réglages affichés ; enregistres : ceux qu'Éléa a gardés (null : rien encore)
  function panneau(o, enregistres) {
    zone.innerHTML = '<div id="reglages"></div>';
    let dernier = enregistres;
    REG.panneau(zone.firstChild, o, {
      enregistres,
      surEnregistre: x => { dernier = x; },
      surEssai: x => { appliquer(x); ouvrir(() => panneau(x, dernier)); },
    });
  }

  // réglages lus dans Éléa ; sinon les derniers connus de l'élève ; sinon ceux du niveau par défaut
  REG.charger().then(r => {
    if (garde.signature === null) meilleuresTransmises();
    const o = r.o || (garde.code && REG.depuisCode(garde.code)) || REG.defaut(CFG.defaut);
    appliquer(o);
    if (r.prof) { panneau(o, r.o); return; }
    ouvrir();
    // note et objectifs à jour si les réglages ont changé depuis la dernière fois
    if (stock.has(PRE + 'suivi')) { sale = true; synchroniser(); }
  });
})();
