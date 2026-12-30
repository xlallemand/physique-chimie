/* ============================================================
   Réglages du professeur d'une application mobile dans Éléa (Moodle)

   Ajouté dans les paquets fabriqués pour Éléa (Elea27/outil/mobile.py),
   chargé par elea/lanceur.html avant elea/elea-appli.js.

   Où sont les réglages : dans la DESCRIPTION de l'activité « Paquetage SCORM »,
   sous la forme d'un code entre doubles crochets, par exemple
     [[reglages-appli v=1 c=1re p=* n=* k=eleve q=5 d=p a=ries m=dsfpgv l=1 g=comp s=0]]
   Un paquet SCORM ne peut rien enregistrer pour toute la classe ; la description, elle,
   appartient à l'activité : elle est la même pour tous les élèves, elle suit l'activité
   quand on la duplique ou qu'on sauvegarde le parcours, et remplacer le zip n'y touche pas.

     c  niveau (2de, 1re, tle ; tous : application sans niveaux)
     p  compétences proposées (* : toutes celles du niveau)
     n  compétences notées (* : toutes celles proposées)
     k  choix des compétences : eleve, auto, impose
     q  questions par séance              d  difficulté : p (progressive), 1, 2, 3
     a  aides : r rappel, i indice, e exemple, s solution   (- : aucune)
     m  visible : d découverte, s suivi, f fiches, g succès, v visite guidée, p version papier,
        c défi chrono, t test de positionnement, e entraînement sans note   (- : rien) ; liste de chaque application : CFG.modules
     l  1 : l'élève peut changer de classe
     g  note : comp (compétences), seances (meilleures séances)
     s  nombre de séances demandées

   Application avec entraînement (CFG.entrainement, ex. calcul-numerique) : les réglages des séances
   (k, q, d, a, s) ne valent que pour les séances notées, qui portent sur les compétences notées (n),
   quelle que soit la note ; les autres compétences proposées servent à l'entraînement.
   Application sans niveaux : un seul « niveau » dans CFG.classes, la partie Niveau n'est pas affichée.

   Lecture (professeur et élèves) : page de l'activité (mod/scorm/view.php), avec
   « preventskip », car l'élève passe normalement directement au contenu.
   Écriture (professeur seulement, quand il clique sur « Enregistrer ») : le formulaire
   « Paramètres » de l'activité est rempli et envoyé avec sa propre session ; Moodle vérifie ses droits.
   Seule la description change ; si l'envoi ne marche pas, le code est donné à copier.

   API (objet REG) :
     REG.defaut(classe)         réglages par défaut d'un niveau
     REG.versCode(o) ; REG.depuisCode(texte) → o ou null (pas de code dans le texte)
     REG.charger()              → Promise { o, prof }   o : null si rien n'est enregistré ou lisible
     REG.enregistrer(o)         → Promise { ok, raison }
     (aide de chaque partie du panneau : elea/elea-reglages-aide.js, objet REG_AIDE)
     REG.panneau(zone, o, { enregistres, surEnregistre(o), surEssai(o) })   le panneau « Réglages du professeur »
                                (enregistres : réglages gardés par Éléa, ou null)
   ============================================================ */
(function () {
  'use strict';

  const CFG = window.ELEA_CONFIG;
  const CLASSES = CFG.classes;                                    // [['2de', '2de'], …]
  const rang = c => CLASSES.findIndex(x => x[0] === c);
  const NIVEAUX = CLASSES.length > 1;                             // l'application a des niveaux
  const LIBRE = !!CFG.entrainement;                               // séances notées d'un côté, entraînement de l'autre
  const COMPS = CFG.comps, IDS = COMPS.map(c => c.id);
  const AIDES = [['r', 'rappel', 'Rappel', 'La fiche de la compétence.'], ['i', 'indice', 'Indices', 'Une étape à la fois.'],
    ['e', 'exemple', 'Exemple', 'Une autre question, résolue.'], ['s', 'solution', 'Solution', 'La question vaut alors 0 point. Sans elle, l’élève peut passer la question (0 point).']];
  const MODULES = CFG.modules;                                    // [[lettre, clé, nom, explication], …]
  const NBS = [3, 5, 8, 10];
  const MAX_SEANCES = 20;                                         // autant de meilleures notes gardées par elea-appli.js

  /* =====================================================================
     Réglages et code
     ===================================================================== */
  const idsNiveau = c => COMPS.filter(x => rang(x.classe) <= rang(c)).map(x => x.id);
  const tout = L => { const o = {}; L.forEach(x => { o[x[1]] = true; }); return o; };
  function defaut(classe) {
    const ids = idsNiveau(classe);
    return { classe, comps: ids.slice(), notees: ids.slice(), choix: 'eleve', nb: 5, diff: 'p', aides: tout(AIDES), modules: tout(MODULES), classeLibre: NIVEAUX, note: 'comp', seances: 0 };
  }
  const memes = (a, b) => a.length === b.length && a.every(x => b.indexOf(x) >= 0);
  const lettres = (L, o) => L.filter(x => o[x[1]]).map(x => x[0]).join('') || '-';
  function versCode(o) {
    return '[[reglages-appli v=1 c=' + o.classe + ' p=' + (memes(o.comps, idsNiveau(o.classe)) ? '*' : o.comps.join(',')) +
      ' n=' + (memes(o.notees, o.comps) ? '*' : o.notees.join(',')) + ' k=' + o.choix + ' q=' + o.nb + ' d=' + o.diff +
      ' a=' + lettres(AIDES, o.aides) + ' m=' + lettres(MODULES, o.modules) + ' l=' + (o.classeLibre ? 1 : 0) + ' g=' + o.note + ' s=' + o.seances + ']]';
  }
  const MOTIF = /\[\[\s*reglages-appli\s([^\]]*)\]\]/;
  // réglages lus dans un texte ; toute valeur absente ou incorrecte prend sa valeur par défaut
  function depuisCode(texte) {
    const m = MOTIF.exec(String(texte || ''));
    if (!m) return null;
    const v = {};
    m[1].replace(/&nbsp;/g, ' ').split(/\s+/).forEach(x => { const i = x.indexOf('='); if (i > 0) v[x.slice(0, i)] = x.slice(i + 1); });
    const o = defaut(rang(v.c) >= 0 ? v.c : CFG.defaut);
    const liste = (s, base) => (s === undefined || s === '*' ? base : s.split(',').filter(id => base === null || base.indexOf(id) >= 0));
    if (v.p !== undefined && v.p !== '*') { const l = liste(v.p, IDS); if (l.length) o.comps = IDS.filter(id => l.indexOf(id) >= 0); }
    o.notees = liste(v.n, o.comps).slice();
    if (!o.notees.length) o.notees = o.comps.slice();
    if (['eleve', 'auto', 'impose'].indexOf(v.k) >= 0) o.choix = v.k;
    if (NBS.indexOf(+v.q) >= 0) o.nb = +v.q;
    if (['p', '1', '2', '3'].indexOf(v.d) >= 0) o.diff = v.d;
    if (v.a !== undefined) AIDES.forEach(x => { o.aides[x[1]] = v.a.indexOf(x[0]) >= 0; });
    if (v.m !== undefined) MODULES.forEach(x => { o.modules[x[1]] = v.m.indexOf(x[0]) >= 0; });
    if (!o.modules.suivi) o.modules.succes = false;               // les succès se consultent dans Mon suivi
    if (v.l !== undefined && NIVEAUX) o.classeLibre = v.l === '1';
    if (v.g === 'seances') o.note = 'seances';
    const n = parseInt(v.s, 10);
    o.seances = Math.min(MAX_SEANCES, Math.max(o.note === 'seances' ? 1 : 0, n > 0 ? n : 0));
    return o;
  }

  /* =====================================================================
     L'activité dans Moodle (page du lecteur SCORM, même origine)
     ===================================================================== */
  // page de Moodle qui contient le paquet : adresse du site et numéro de l'activité
  function activite() {
    try {
      const w = window.parent;
      if (w === window || !w.M || !w.M.cfg) return null;
      const d = w.document, q = new URLSearchParams(w.location.search);
      const cm = (/\bcmid-(\d+)\b/.exec(d.body.className) || [])[1] || q.get('cm') || q.get('id');
      const a = q.get('a') || (d.querySelector('input[name="a"]') || {}).value;
      if (!cm && !a) return null;
      return { racine: w.M.cfg.wwwroot, cm, params: cm ? 'id=' + cm : 'a=' + a, doc: d, direct: !w.location.search };
    } catch (e) { return null; }                                  // hors de Moodle ou autre origine
  }
  const ACT = activite();
  const lireDoc = html => new DOMParser().parseFromString(html, 'text/html');
  async function chercher(url, options, delai) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), delai || 8000);
    try {
      const r = await fetch(url, Object.assign({ credentials: 'same-origin', cache: 'no-store', signal: c.signal }, options || {}));
      if (!r.ok) throw new Error('réponse ' + r.status);
      return await r.text();
    } finally { clearTimeout(t); }
  }
  const pageActivite = () => chercher(ACT.racine + '/mod/scorm/view.php?preventskip=1&' + ACT.params);
  // liens que seul un professeur voit (paramètres, rapports de l'activité)
  const liensProf = d => !!d.querySelector('a[href*="/course/modedit.php?"], a[href*="/mod/scorm/report.php"]');
  // formulaire « Paramètres » de l'activité (seulement si l'utilisateur a le droit de la modifier)
  async function formulaire() {
    if (!ACT.cm) {
      const l = lireDoc(await pageActivite()).querySelector('a[href*="modedit.php"][href*="update="]');
      const m = l && /update=(\d+)/.exec(l.getAttribute('href'));
      if (!m) return null;
      ACT.cm = m[1];
    }
    const d = lireDoc(await chercher(ACT.racine + '/course/modedit.php?return=0&update=' + ACT.cm, null, 20000));
    return Array.from(d.querySelectorAll('form')).find(f => f.querySelector('[name="introeditor[text]"]') && f.querySelector('[name="update"]')) || null;
  }
  async function charger() {
    if (!ACT) return { o: null, prof: false };
    let o = null, prof = liensProf(ACT.doc);
    try {
      const d = lireDoc(await pageActivite());
      o = depuisCode((d.querySelector('#intro') || {}).textContent) || depuisCode(d.body.textContent);
      prof = prof || liensProf(d);
    } catch (e) { /* Éléa ne répond pas : les derniers réglages connus de l'élève (elea-appli.js) */ }
    // le professeur arrive par le bouton « Entrer » (sans adresse détaillée), l'élève par une redirection :
    // si le thème cache les liens du professeur, le formulaire dit s'il peut modifier l'activité
    if (!prof && ACT.direct) { try { prof = !!(await formulaire()); } catch (e) { /* élève */ } }
    return { o, prof };
  }
  // description avec le nouveau code : à la place de l'ancien, sinon à la suite du texte du professeur
  function description(ancienne, code) {
    if (MOTIF.test(ancienne)) return ancienne.replace(MOTIF, () => code);
    return ancienne + '<p>Réglages de l’application (à changer en ouvrant l’activité, pas ici) : ' + code + '</p>';
  }
  async function enregistrer(o) {
    const code = versCode(o);
    if (!ACT) return { ok: false, raison: 'L’application n’est pas ouverte dans Éléa.' };
    try {
      const f = await formulaire();
      if (!f) return { ok: false, raison: 'Éléa ne te laisse pas modifier cette activité.' };
      const D = new FormData(f);
      D.set('introeditor[text]', description(String(D.get('introeditor[text]') || ''), code));
      ['cancel', 'submitbutton', 'submitbutton2'].forEach(k => D.delete(k));
      D.set('submitbutton2', '1');                                // « Enregistrer et revenir au cours »
      await chercher(ACT.racine + '/course/modedit.php', { method: 'POST', body: D }, 30000);
      // contrôle : ce que les élèves liront
      const lu = depuisCode(lireDoc(await pageActivite()).body.textContent);
      if (lu && versCode(lu) === code) return { ok: true };
      return { ok: false, raison: 'Éléa n’a pas gardé les réglages.' };
    } catch (e) { return { ok: false, raison: 'Éléa n’a pas répondu.' }; }
  }

  /* =====================================================================
     Panneau « Réglages du professeur »
     ===================================================================== */
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function bouton(cls, html, fn, label) {
    const b = el('button', cls, html);
    b.type = 'button';
    if (label) b.setAttribute('aria-label', label);
    b.addEventListener('click', fn);
    return b;
  }
  const pl = (n, mot) => n + ' ' + mot + (n > 1 ? 's' : '');
  const copie = o => JSON.parse(JSON.stringify(o));

  // compétences d'un thème (CFG.themes : { id, nom, familles }), d'une famille
  const THEMES = CFG.themes || [];
  const idsTheme = t => COMPS.filter(c => t.familles.indexOf(c.f) >= 0).map(c => c.id);
  // nom de ce qui est noté : « Puissances de 10 », « Conversions et Écriture scientifique » ; '' si ce ne sont pas des thèmes ou des familles entiers
  // (famille du même nom que son thème : on ne la nomme pas seule)
  function nomNotees(o) {
    let reste = o.notees.slice();
    const noms = [];
    const prendre = (nom, ids) => { if (ids.length && ids.every(id => reste.indexOf(id) >= 0)) { noms.push(nom); reste = reste.filter(id => ids.indexOf(id) < 0); } };
    THEMES.forEach(t => prendre(t.nom, idsTheme(t)));
    CFG.familles.filter(f => !THEMES.some(t => t.nom === f.nom)).forEach(f => prendre(f.nom, COMPS.filter(c => c.f === f.id).map(c => c.id)));
    return reste.length ? '' : noms.length > 1 ? noms.slice(0, -1).join(', ') + ' et ' + noms[noms.length - 1] : noms[0] || '';
  }
  // l'élève a-t-il des séances d'entraînement sans note ?
  const avecEntrainement = o => LIBRE && !!o.modules.entrainement && (o.note === 'seances' || o.comps.some(id => o.notees.indexOf(id) < 0));

  function panneau(zone, depart, opts) {
    const o = copie(depart);
    let garde = opts.enregistres ? versCode(opts.enregistres) : null;                // code enregistré dans Éléa (null : rien encore)
    const ouvertes = {};                                          // familles dépliées
    const aides = {};                                             // aides dépliées
    let remplirAides = [];                                        // aides des parties : refaites à chaque changement (chiffres à jour)
    zone.innerHTML = '';
    const page = el('div', 'er-page epr');
    zone.appendChild(page);
    const corps = el('div');
    const etat = el('p', 'epr-etat');
    etat.setAttribute('role', 'status');
    const secours = el('div');
    const bOk = bouton('btn-primary', 'Enregistrer<span class="epr-long"> pour les élèves</span>', sauver);
    const bVoir = bouton('btn-secondary', 'Essayer comme un élève', () => { if (!erreur()) opts.surEssai(copie(o)); });

    // aide d'une partie : bouton « ? Aide » à droite du titre, texte dépliable (REG_AIDE)
    function texteAide(cle) {
      const x = {
        classes: CLASSES.map(c => ({ nom: c[1], nb: idsNiveau(c[0]).length })),
        familles: CFG.familles.filter(f => COMPS.some(c => c.f === f.id && o.notees.indexOf(c.id) >= 0)).length,
        nom: nomNotees(o), entrainement: avecEntrainement(o),
      };
      return REG_AIDE[cle](o, x).map(g => (g.titre ? '<h4 class="epr-h4">' + g.titre + '</h4>' : '') +
        '<dl>' + g.lignes.map(l => '<div' + (l[0] === 'Avec tes réglages' ? ' class="epr-toi"' : '') + '><dt>' + l[0] + '</dt><dd>' + l[1] + '</dd></div>').join('') + '</dl>').join('');
    }
    function titreAide(c, titre, cle, nom) {
      const t = el('div', 'epr-titre');
      t.appendChild(titre);
      const z = el('div', 'callout epr-aide');
      z.id = 'epr-aide-' + cle;
      const b = bouton('btn-small epr-aide-b', '', () => { aides[cle] = !aides[cle]; montrer(); majTout(); }, 'Aide : ' + nom);
      b.setAttribute('aria-controls', z.id);
      const montrer = () => {
        b.innerHTML = aides[cle] ? 'Fermer l’aide' : '<span aria-hidden="true">?</span> Aide';
        b.setAttribute('aria-expanded', String(!!aides[cle]));
        z.hidden = !aides[cle];
        z.innerHTML = aides[cle] ? texteAide(cle) : '';
      };
      montrer();
      t.appendChild(b);
      c.appendChild(t);
      c.appendChild(z);
      return montrer;
    }
    // une section : titre, aide, contenu
    let numero = 0;
    function section(titre, cle, petit) {
      const c = el('section', 'er-card');
      titre = (++numero) + '. ' + titre;
      remplirAides.push(titreAide(c, el('h3', 'epr-h', titre), cle, titre.replace(/^\d+\. /, '')));
      if (petit) c.appendChild(el('p', 'epr-petit', petit));
      corps.appendChild(c);
      return c;
    }
    // choix unique : boutons côte à côte
    function segment(parent, label, choix, val, fn) {
      const s = el('div', 'epr-seg');
      s.setAttribute('role', 'group');
      s.setAttribute('aria-label', label);
      choix.forEach(c => {
        const b = bouton('', c[1], () => { fn(c[0]); dessiner(label, c[0]); });
        b.dataset.v = c[0];
        b.setAttribute('aria-pressed', String(c[0] === val));
        s.appendChild(b);
      });
      s.dataset.groupe = label;
      parent.appendChild(s);
      return s;
    }
    const sousTitre = (parent, t) => parent.appendChild(el('h4', 'epr-h4', t));
    // cases à cocher (aides, modules visibles)
    function cases(parent, L, obj, bloque) {
      const u = el('div', 'epr-cases');
      L.forEach(x => {
        const off = bloque && bloque(x[1]);
        const l = el('label', 'epr-case' + (off ? ' off' : ''), '<input type="checkbox"' + (obj[x[1]] ? ' checked' : '') + (off ? ' disabled' : '') + '><span><b>' + x[2] + '</b><small>' + x[3] + '</small></span>');
        l.firstChild.dataset.cle = x[1];
        l.firstChild.addEventListener('change', e => {
          obj[x[1]] = e.target.checked;
          if (x[1] === 'suivi') { o.modules.succes = e.target.checked; dessiner(null, null, 'suivi'); return; }
          maj();
        });
        u.appendChild(l);
      });
      parent.appendChild(u);
    }

    // compétences d'une famille : proposée, notée
    function famille(parent, f, avecNotes) {
      const L = COMPS.filter(c => c.f === f.id);
      const d = el('div', 'epr-fam');
      const t = bouton('epr-fam-t', '', () => {
        ouvertes[f.id] = !ouvertes[f.id];
        t.setAttribute('aria-expanded', String(!!ouvertes[f.id]));
        c.hidden = !ouvertes[f.id];
      });
      t.setAttribute('aria-expanded', String(!!ouvertes[f.id]));
      const c = el('div', 'epr-fam-c');
      c.id = 'epr-' + f.id;
      t.setAttribute('aria-controls', c.id);
      c.hidden = !ouvertes[f.id];
      const grille = el('div', 'epr-grille' + (avecNotes ? '' : ' epr-une'));
      const lignes = [];
      // ligne : toutes les compétences de la famille (ids), ou une seule
      function ligne(ids, nom, cls) {
        const l = el('div', 'epr-l' + (cls ? ' ' + cls : ''));
        l.appendChild(el('span', '', nom));
        const texte = nom.replace(/<[^>]+>/g, ' ');
        const boite = (cle, fn, lib) => {
          const lab = el('label', 'epr-b', '<input type="checkbox" aria-label="' + lib + ' : ' + texte + '"><span>' + lib + '</span>'), i = lab.firstChild;
          i.dataset.cle = cle + '-' + (ids.length > 1 ? f.id : ids[0]);
          // (raccourcis des thèmes et règle de la note à jour)
          i.addEventListener('change', () => { fn(i.checked); if (LIBRE) { dessiner(null, null, i.dataset.cle); return; } majFam(); maj(); });
          l.appendChild(lab);
          return i;
        };
        const mettre = (cle, oui) => { o[cle] = IDS.filter(id => (ids.indexOf(id) >= 0 ? oui : o[cle].indexOf(id) >= 0)); };
        const p = boite('p', oui => { mettre('comps', oui); mettre('notees', oui); }, 'proposée');
        const n = avecNotes ? boite('n', oui => { if (oui) mettre('comps', true); mettre('notees', oui); }, 'notée') : null;
        lignes.push(() => {
          [[p, o.comps], [n, o.notees]].forEach(x => {
            if (!x[0]) return;
            const k = ids.filter(id => x[1].indexOf(id) >= 0).length;
            x[0].checked = k === ids.length;
            x[0].indeterminate = k > 0 && k < ids.length;
          });
        });
        grille.appendChild(l);
      }
      if (L.length > 1) ligne(L.map(x => x.id), 'Toute la famille', 'epr-tete');
      L.forEach(x => ligne([x.id], x.titre + (x.classe === CLASSES[0][0] ? '' : ' <span class="epr-niv">' + CLASSES[rang(x.classe)][1] + '</span>')));
      function majFam() {
        lignes.forEach(fn => fn());
        const np = L.filter(x => o.comps.indexOf(x.id) >= 0).length, nn = L.filter(x => o.notees.indexOf(x.id) >= 0).length;
        t.innerHTML = '<b>' + f.nom + '</b><span class="epr-petit">' + (np ? pl(np, 'proposée') + (avecNotes ? ', ' + pl(nn, 'notée') : '') + ' sur ' + L.length : 'masquée') + '</span><span class="epr-chev" aria-hidden="true">▾</span>';
      }
      majFam();
      c.appendChild(grille);
      d.appendChild(t); d.appendChild(c);
      parent.appendChild(d);
    }

    // ce qui empêche d'enregistrer
    function erreur() {
      if (!o.comps.length) return 'Propose au moins une compétence.';
      if (LIBRE && !o.notees.length) return 'Note au moins une compétence.';
      if (o.note === 'comp' && !o.notees.length) return 'Note au moins une compétence, ou choisis la note des séances.';
      return '';
    }
    let occupe = false;
    // état du pied : à enregistrer, enregistré, erreur
    function maj(message, cls) {
      const e = erreur(), change = versCode(o) !== garde;
      etat.className = 'epr-etat' + (e ? ' ko' : cls ? ' ' + cls : '');
      etat.textContent = e || message || (garde === null ? 'Rien n’est encore enregistré : les élèves ont les réglages par défaut (' + (NIVEAUX ? CLASSES[rang(CFG.defaut)][1] : 'tout est noté') + ').'
        : change ? 'Modifications pas encore enregistrées.' : 'Réglages enregistrés : ce sont ceux des élèves.');
      bOk.disabled = !!e || occupe || !change;
      bVoir.disabled = !!e || occupe;
      if (change && !message) secours.innerHTML = '';
      remplirAides.forEach(fn => fn());
    }
    async function sauver() {
      if (erreur() || occupe) return;
      occupe = true;
      const envoi = copie(o);
      maj('Enregistrement dans Éléa…');
      const r = await enregistrer(envoi);
      occupe = false;
      if (r.ok) {
        garde = versCode(envoi);
        opts.surEnregistre(envoi);
        secours.innerHTML = '';
        if (versCode(o) === garde) maj('✓ Réglages enregistrés. Chaque élève les reçoit à sa prochaine ouverture de l’activité.', 'ok'); else maj();
        return;
      }
      maj(r.raison + ' Colle le code à la main, comme indiqué au-dessus.', 'ko');
      secoursManuel(versCode(envoi));
    }
    // l'enregistrement automatique n'a pas marché : code à coller dans la description
    function secoursManuel(code) {
      secours.innerHTML = '';
      const c = el('div', 'er-card epr-secours', '<h3 class="epr-h">Coller le code dans Éléa</h3><ol><li>Copie ce code.</li><li>Dans l’activité, ouvre <b>Paramètres</b>.</li>' +
        '<li>Colle-le dans <b>Description</b>, à la place de l’ancien s’il y en a un.</li><li>Enregistre, puis rouvre l’activité.</li></ol>');
      const z = el('textarea', 'epr-code');
      z.readOnly = true; z.rows = 3; z.value = code;
      z.setAttribute('aria-label', 'Code des réglages');
      c.appendChild(z);
      const b = bouton('btn-small', 'Copier le code', async () => {
        z.select();
        let ok = false;
        try { await navigator.clipboard.writeText(code); ok = true; } catch (e) { try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } }
        b.textContent = ok ? '✓ Code copié' : 'Sélectionné : copie-le avec Ctrl + C';
      });
      c.appendChild(b);
      secours.appendChild(c);
      c.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    // tout le contenu ; le focus revient sur le bouton touché (groupe, valeur) ou la case (cle)
    function dessiner(groupe, valeur, cle) {
      const haut = zone.scrollTop;
      corps.innerHTML = '';
      remplirAides = [];
      numero = 0;

      if (NIVEAUX) {
        const s1 = section('Niveau', 'niveau', 'Choisir un niveau remet toutes ses compétences, proposées et notées. Le reste ne change pas.');
        segment(s1, 'Niveau', CLASSES, o.classe, v => { o.classe = v; o.comps = idsNiveau(v); o.notees = o.comps.slice(); });
        const lib = el('label', 'epr-case epr-seule', '<input type="checkbox"' + (o.classeLibre ? ' checked' : '') + '><span><b>L’élève peut changer de classe</b><small>Il peut travailler les compétences des classes suivantes : elles ne sont pas notées.</small></span>');
        lib.firstChild.addEventListener('change', e => { o.classeLibre = e.target.checked; maj(); });
        s1.appendChild(lib);
      }

      const s2 = section('Compétences', 'competences', LIBRE ? 'Les séances notées portent sur les compétences notées. Les autres compétences proposées servent à s’entraîner, sans note.' : o.note === 'comp' ? 'Une compétence peut être proposée sans être notée. Tu peux en ajouter d’une classe suivante.' : 'Coche celles que les séances peuvent proposer.');
      if (THEMES.length) {
        // raccourci : tout noter, ou un seul thème (les compétences déjà proposées le restent)
        sousTitre(s2, 'Ce que tu notes');
        const choix = [['T', 'Tout', IDS]].concat(THEMES.map(t => [t.id, t.nom, idsTheme(t)]));
        const actuel = choix.find(x => memes(x[2], o.notees));
        segment(s2, 'Ce que tu notes', choix, actuel ? actuel[0] : '', v => {
          o.notees = choix.find(x => x[0] === v)[2].slice();
          o.comps = IDS.filter(id => o.comps.indexOf(id) >= 0 || o.notees.indexOf(id) >= 0);
        }).classList.add('epr-seg-long');
        s2.appendChild(el('p', 'epr-petit', actuel ? (actuel[0] === 'T' ? 'Toutes les compétences sont notées.' : 'Le reste est proposé sans être noté, sauf si tu le masques ci-dessous.') : 'Choix à la carte, compétence par compétence.'));
        sousTitre(s2, 'Compétence par compétence');
      }
      CFG.familles.forEach(f => famille(s2, f, LIBRE || o.note === 'comp'));

      const s3 = section(LIBRE ? 'Séances notées' : 'Séances', 'seances', LIBRE ? 'Ces réglages ne changent rien à l’entraînement : 5 questions, difficulté progressive, toutes les aides, thème au choix de l’élève.' : '');
      sousTitre(s3, 'Qui choisit les compétences ?');
      segment(s3, 'Qui choisit les compétences', [['eleve', 'L’élève'], ['auto', 'Automatique'], ['impose', 'Imposées']], o.choix, v => { o.choix = v; });
      s3.appendChild(el('p', 'epr-petit', { eleve: 'Automatique au départ ; l’élève peut aussi cocher les compétences qu’il veut travailler.', auto: 'Toujours d’après le suivi de l’élève : ce qui lui pose problème, puis du nouveau quand les prérequis sont maîtrisés.', impose: 'Toutes les compétences ' + (LIBRE ? 'notées' : 'proposées') + ', à tour de rôle, sans attendre les prérequis.' }[o.choix]));
      sousTitre(s3, 'Questions par séance');
      segment(s3, 'Questions par séance', NBS.map(n => [n, String(n)]), o.nb, v => { o.nb = v; });
      sousTitre(s3, 'Difficulté');
      segment(s3, 'Difficulté', [['p', 'Progressive'], ['1', 'Facile'], ['2', 'Moyenne'], ['3', 'Difficile']], o.diff, v => { o.diff = v; });
      s3.appendChild(el('p', 'epr-petit', o.diff === 'p' ? 'Elle monte ou descend selon les réussites de l’élève.' : 'La même pour toutes les questions, quand la compétence en a de cette difficulté.'));
      sousTitre(s3, LIBRE ? 'Aides' : 'Aides pendant les séances');
      cases(s3, AIDES, o.aides);

      const s4 = section('Ce que l’élève voit', 'visible', 'Les séances sont toujours là.');
      cases(s4, MODULES, o.modules, k => k === 'succes' && !o.modules.suivi);

      const s5 = section('Note', 'note');
      segment(s5, 'Note', [['comp', 'Compétences'], ['seances', 'Meilleures séances']], o.note, v => { o.note = v; if (v === 'seances' && !o.seances) o.seances = 1; if (v === 'comp') o.notees = o.notees.length ? o.notees : o.comps.slice(); });
      sousTitre(s5, LIBRE ? 'Séances notées demandées' : 'Séances demandées');
      const st = el('div', 'epr-pas');
      const min = o.note === 'seances' ? 1 : 0;
      const regler = d => { o.seances = Math.min(MAX_SEANCES, Math.max(min, o.seances + d)); dessiner('Séances', d); };
      const moins = bouton('', '−', () => regler(-1), 'Une séance de moins'), plus = bouton('', '+', () => regler(1), 'Une séance de plus');
      moins.dataset.v = -1; plus.dataset.v = 1;
      moins.disabled = o.seances <= min; plus.disabled = o.seances >= MAX_SEANCES;
      st.dataset.groupe = 'Séances';
      st.appendChild(moins); st.appendChild(el('b', '', o.seances ? String(o.seances) : 'aucune')); st.appendChild(plus);
      s5.appendChild(st);
      s5.appendChild(el('div', 'callout callout-accent epr-regle', regle(o)));
      maj();

      // position et focus gardés
      zone.scrollTop = haut;
      let vise = null;
      if (groupe) { vise = corps.querySelector('[data-groupe="' + groupe + '"] [data-v="' + valeur + '"]'); if (vise && vise.disabled) vise = vise.parentNode.querySelector('button:not([disabled])'); }
      if (cle) vise = corps.querySelector('input[data-cle="' + cle + '"]');
      if (vise) vise.focus({ preventScroll: true });
    }

    const tete = el('div', 'er-card', '<span class="er-badge">PROFESSEUR</span>');
    const montrerGeneral = titreAide(tete, el('h2', 'er-titre', CFG.titre + ' : réglages'), 'general', 'enregistrer et changer les réglages');
    tete.appendChild(el('p', 'er-contexte', 'Ces réglages valent pour tous les élèves de cette activité. ' + (LIBRE ? '<b>Une activité donne une note.</b> Pour une deuxième note (un autre thème), ou pour un autre groupe, duplique' : 'Pour un autre groupe ou un autre niveau, duplique') + ' l’activité dans Éléa et règle la copie. Les élèves ne voient pas cette page.'));
    // toutes les aides à la fois
    const ligneTout = el('div', 'epr-tout', '<p class="epr-petit">Chaque partie a une aide : ce que chaque choix change pour les élèves et pour leur note.</p>');
    const CLES = Object.keys(REG_AIDE).filter(k => NIVEAUX || k !== 'niveau'), toutOuvert = () => CLES.every(k => aides[k]);
    const bTout = bouton('btn-small', '', () => {
      const oui = !toutOuvert();
      CLES.forEach(k => { aides[k] = oui; });
      montrerGeneral(); remplirAides.forEach(fn => fn()); majTout();
    });
    function majTout() { bTout.textContent = toutOuvert() ? 'Fermer toutes les aides' : 'Ouvrir toutes les aides'; }
    majTout();
    ligneTout.appendChild(bTout);
    tete.appendChild(ligneTout);
    page.appendChild(tete);
    page.appendChild(corps);
    page.appendChild(secours);
    const pied = el('div', 'epr-pied');
    const act = el('div', 'epr-pied-b');
    act.appendChild(bOk); act.appendChild(bVoir);
    pied.appendChild(etat); pied.appendChild(act);
    zone.appendChild(pied);
    dessiner();
  }
  // règle de la note, en clair (professeur)
  function regle(o) {
    const n = o.seances;
    if (LIBRE) {
      const nom = nomNotees(o), sur = memes(o.notees, IDS) ? 'toutes les compétences' : nom ? '<b>' + nom + '</b>' : 'les <b>compétences notées</b> (' + o.notees.length + ')';
      const libre = avecEntrainement(o) ? ' L’entraînement ne compte pas.' : '';
      if (o.note === 'seances') return 'Note sur 20 : ' + (n > 1 ? 'moyenne des <b>' + n + ' meilleures séances notées</b>' : '<b>meilleure séance notée</b>') + ', sur ' + sur + '. Elle arrive dans le carnet, et l’activité est achevée, ' + (n > 1 ? 'quand l’élève a terminé ' + n + ' séances notées.' : 'dès la première séance notée terminée.') + libre;
      return 'Note sur 20 : réussite sur ' + sur + ', chaque compétence comptant autant (la meilleure note est gardée ; une compétence jamais travaillée compte 0). Elle arrive dans le carnet, et l’activité est achevée, ' +
        (n ? 'quand l’élève a terminé ' + n + (n > 1 ? ' séances notées.' : ' séance notée.') : 'dès la première question.') + libre;
    }
    if (o.note === 'seances') return 'Note sur 20 : ' + (n > 1 ? 'moyenne des <b>' + n + ' meilleures séances</b>' : '<b>meilleure séance</b>') + '. Elle arrive dans le carnet, et l’activité est achevée, ' + (n > 1 ? 'quand l’élève a terminé ' + n + ' séances.' : 'dès la première séance terminée.');
    return 'Note sur 20 : moyenne des familles, d’après la réussite sur les <b>compétences notées</b> (la meilleure est gardée ; une compétence jamais travaillée compte 0). Elle arrive dans le carnet, et l’activité est achevée, ' +
      (n ? 'quand l’élève a terminé ' + pl(n, 'séance') + '.' : 'dès la première question.');
  }

  window.REG = { defaut, versCode, depuisCode, charger, enregistrer, panneau, pluriel: pl, nomNotees, avecEntrainement, toutes: o => memes(o.notees, IDS) };
})();
