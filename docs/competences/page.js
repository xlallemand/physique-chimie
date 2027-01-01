// Page commune de relecture et de modification des compétences (TSpé et STI2D).
// Chaque niveau a sa petite page index.html, qui pose window.PAGE puis charge ses données et ce fichier.
'use strict';
const P = window.PAGE, BASE = window[P.donnees], SUJETS = window[P.sujets];
const SEUILS = Object.assign({ s1a: 0.15, s2: 0.20, s3: 0.08 }, window.SEUILS_NIVEAUX);
const $ = id => document.getElementById(id);
document.body.innerHTML = `<main>
<nav class="niveaux" aria-label="Niveau"></nav>
<h1></h1>
<div class="intro"></div>
<div class="barre">
  <button type="button" id="mode">Modifier</button>
  <button type="button" id="tout">Tout déplier</button>
  <button type="button" id="ouvrir" class="ed">Ouvrir un reglages.js</button>
  <input type="file" id="fichier" accept=".js" hidden>
  <button type="button" id="enregistrer" class="ed">Enregistrer reglages.js</button>
  <span id="etat" role="status"></span>
</div>
<div class="carte ed"><p class="aide">Change ce que tu veux, puis enregistre : le fichier <strong>reglages.js</strong> remplace celui du dossier <strong class="dossier"></strong>. Les données d'origine ne sont jamais effacées.</p>
<div class="seuils" id="seuils"></div></div>
<div id="chapitres"></div>
<h2>Sujets comptés</h2>
<div id="sujets"></div>
</main>`;
// réglages en cours de modification (toujours complets)
const completer = r => ({ pour: P.code, seuils: (r && r.seuils) || {}, competences: (r && r.competences) || {}, ajouts: (r && r.ajouts) || [] });
let R = completer(window.REGLAGES), modifie = false, edition = false;
const ouverts = new Set();   // chapitres dépliés
const NIVEAUX = { '1a': '1a : indispensable à savoir, fréquent au bac', '1b': '1b : indispensable à savoir', '2': '2 : indispensable à savoir faire', '3': '3 : réussir au bac', '4': '4 : aller plus loin' };
// ordre d'affichage (les clés numériques d'un objet passent toujours en premier)
const ORDRE = ['1a', '1b', '2', '3', '4'], CHOIX = ORDRE.map(n => [n, NIVEAUX[n]]);
const NATURES = { D: 'Définition', F: 'Formule', M: 'Méthode', X: 'Démonstration', E: 'Expérimental', N: 'Python' };

// petit constructeur d'éléments
function el(nom, props, ...enfants) {
  const n = Object.assign(document.createElement(nom), props || {});
  n.append(...enfants);
  return n;
}
function change() {
  modifie = true;
  $('etat').textContent = 'Modifications non enregistrées';
  $('enregistrer').disabled = false;
}
// « 3, 5-7, A, 1 bis » → ['3', '5', '6', '7', 'A', '1 bis'], dans l'ordre de la feuille du chapitre ; null si illisible
function lireExos(t, feuille) {
  const connus = (feuille || []).map(e => e.n), s = new Set();
  const trouver = m => connus.find(n => n.toLowerCase() === m.toLowerCase());
  const lire = m => {
    const x = m.match(/^(\d{1,3})\s*-\s*(\d{1,3})$/);
    if (trouver(m)) s.add(trouver(m));
    else if (x && +x[1] <= +x[2]) for (let i = +x[1]; i <= +x[2]; i++) s.add(String(i));
    else if (/^[\p{L}\d]{1,8}( bis| ter)?$/u.test(m)) s.add(m);
    else return false;
    return true;
  };
  // séparés par des virgules ; à défaut, par des espaces
  for (const m of t.split(/[,;]/).map(x => x.trim().replace(/\s+/g, ' ')).filter(Boolean))
    if (!lire(m) && !(m.includes(' ') && m.split(' ').every(lire))) return null;
  const rang = n => connus.includes(n) ? connus.indexOf(n) : connus.length;
  return [...s].sort((a, b) => rang(a) - rang(b) || (parseInt(a) || 0) - (parseInt(b) || 0));
}
const pareil = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// garde une valeur seulement si elle diffère de l'origine : le reste continue à suivre les calculs
function regler(id, cle, valeur, origine) {
  const m = R.competences[id] || (R.competences[id] = {});
  if (pareil(valeur, origine)) delete m[cle]; else m[cle] = valeur;
  if (!Object.keys(m).length) delete R.competences[id];
  change();
}

function champ(libelle, noeud) { return el('label', {}, libelle, noeud); }
function champTexte(valeur, surChange, lignes) {
  const t = el(lignes ? 'textarea' : 'input', { value: valeur || '', autocomplete: 'off' });
  if (lignes) t.rows = 2;
  t.addEventListener('change', () => surChange(t.value.trim(), t));
  return t;
}
// chapitre d'une compétence (son id commence par le numéro du chapitre)
const feuilleDe = id => (BASE.find(c => c.n === +id.split('.')[0]) || {}).feuille;
function champExos(valeur, surChange, feuille) {
  const t = champTexte((valeur || []).join(', '), (v, n) => {
    const x = lireExos(v, feuille);
    n.classList.toggle('erreur', !x);
    n.setCustomValidity(x ? '' : 'Écris des numéros ou des lettres séparés par des virgules, par exemple 3, 5-7, A.');
    if (x) surChange(x); else n.reportValidity();
  });
  return t;
}
function liste(options, valeur, surChange) {
  const s = el('select');
  for (const [v, t] of options) s.append(el('option', { value: v, textContent: t }));
  s.value = valeur;
  s.addEventListener('change', () => surChange(s.value));
  return s;
}
const bouton = (texte, action, nom, classe) => {
  const b = el('button', { type: 'button', textContent: texte, className: classe || '' });
  if (nom) b.setAttribute('aria-label', nom);
  b.addEventListener('click', action);
  return b;
};

function ligneOrigine(k) {
  const m = R.competences[k.id] || {}, d = el('div', { className: 'ligne' });
  // niveau que donnerait le calcul seul, avec les seuils en cours
  const auto = appliquerReglages([{ n: 0, competences: [k] }], SEUILS, { seuils: R.seuils })[0].competences[0];
  const nAuto = auto.niveau + (auto.rang || '');
  const marquer = () => { d.classList.toggle('modifiee', !!R.competences[k.id]); };
  if (m.masquee) d.classList.add('masquee');
  const sur = (cle, origine) => v => { regler(k.id, cle, v, origine); marquer(); };
  d.append(
    el('div', { className: 'id', textContent: k.id }),
    el('div', { className: 'champs' },
      champ('Compétence', champTexte(m.texte !== undefined ? m.texte : k.texte, v => { if (v) sur('texte', k.texte)(v); else dessiner(); }, true)),
      champ('Formule (jamais affichée dans une question)', champTexte(m.formule !== undefined ? m.formule : k.formule, sur('formule', k.formule || '')))),
    el('div', { className: 'niv' }, champ('Niveau', liste([['', 'Calculé : ' + nAuto], ...CHOIX], m.niveau || '', v => { regler(k.id, 'niveau', v || undefined, undefined); marquer(); }))),
    el('div', { className: 'exo' }, champ('Exercices papier', champExos(m.exercices || k.exercices, sur('exercices', k.exercices), feuilleDe(k.id)))),
    el('div', { className: 'actions' },
      el('span', { className: 'info', textContent: NATURES[k.nature] + ', ' + k.nb + (k.nb > 1 ? ' sujets sur ' : ' sujet sur ') + k.sur }),
      bouton(m.masquee ? 'Remettre' : 'Retirer', () => { regler(k.id, 'masquee', m.masquee ? undefined : true, undefined); dessiner(); }, (m.masquee ? 'Remettre ' : 'Retirer ') + k.id),
      bouton('Annuler mes changements', () => { if (R.competences[k.id]) { delete R.competences[k.id]; change(); dessiner(); } }, 'Annuler mes changements sur ' + k.id, 'annuler')));
  marquer();
  return d;
}
function ligneAjout(a) {
  const d = el('div', { className: 'ligne modifiee' });
  const sur = cle => v => { a[cle] = v; change(); };
  d.append(
    el('div', { className: 'id', textContent: a.id }),
    el('div', { className: 'champs' },
      champ('Compétence', champTexte(a.texte, sur('texte'), true)),
      champ('Formule (jamais affichée dans une question)', champTexte(a.formule, sur('formule')))),
    el('div', { className: 'niv' }, champ('Niveau', liste(CHOIX, a.niveau, sur('niveau'))),
      champ('Nature', liste(Object.entries(NATURES), a.nature, sur('nature')))),
    el('div', { className: 'exo' }, champ('Exercices papier', champExos(a.exercices, sur('exercices'), feuilleDe(a.id)))),
    el('div', { className: 'actions' }, el('span', { className: 'info', textContent: 'Ajoutée par toi, non comptée au bac' }),
      bouton('Supprimer', () => { R.ajouts = R.ajouts.filter(x => x !== a); change(); dessiner(); }, 'Supprimer ' + a.id)));
  return d;
}
// --- relecture : un tableau par niveau, du plus fréquent au moins fréquent ---
const cleNiveau = k => k.niveau + (k.rang || '');
const pastille = n => el('span', { className: 'pastille n' + n, textContent: n });
const nomChap = c => (c.n ? c.n + '. ' : '') + c.titre;
// exercice de l'application qui n'est pas sur la feuille papier
const horsPapier = (c, n) => (c.feuille || []).some(e => e.n === n && e.hors);
const SITE = 'https://xlallemand.github.io/physique-chimie/applications/';
// feuille d'exercices et correction en PDF (chemins depuis applications/)
const lienPdf = (chemin, texte) => el('a', { href: '../../applications/' + chemin, download: '', textContent: texte });
function lecture(c) {
  const blocs = [];
  if (c.pdf) blocs.push(el('p', { className: 'pdf' }, lienPdf(c.pdf, 'Télécharger les exercices (PDF)'), ' ', lienPdf(c.pdfCorrection, 'Télécharger la correction (PDF)')));
  for (const n of ORDRE) {
    const ks = c.competences.filter(k => cleNiveau(k) === n).sort((a, b) => (b.freq ?? -1) - (a.freq ?? -1));
    if (!ks.length) continue;
    const corps = el('tbody');
    for (const k of ks) {
      const cel = (nom, ...x) => { const t = el('td', {}, ...x); t.dataset.nom = nom; return t; };
      const texte = [k.texte];
      if (k.formule) texte.push(el('span', { className: 'formule', textContent: k.formule }));
      corps.append(el('tr', {}, cel('', ...texte), cel('Nature', NATURES[k.nature]),
        cel('Au bac', k.freq === null ? 'non comptée' : k.nb + ' sur ' + k.sur + ' (' + Math.round(k.nb / k.sur * 100) + ' %)'),
        cel('Exercices papier', k.exercices.length ? k.exercices.map(n => n + (horsPapier(c, n) ? ' (application)' : '')).join(', ') : 'aucun')));
    }
    const nom = NIVEAUX[n].slice(NIVEAUX[n].indexOf(':') + 2);
    blocs.push(el('h3', {}, pastille(n), nom[0].toUpperCase() + nom.slice(1)),
      el('table', {}, el('thead', {}, el('tr', {}, ...['Compétence', 'Nature', 'Au bac', 'Exercices papier'].map(t => el('th', { scope: 'col', textContent: t })))), corps));
  }
  if (c.bac && c.bac.length) blocs.push(el('p', { className: 'info', textContent: 'Exercices type bac du chapitre : ' + c.bac.map(b => b.n + ' (' + b.titre + ')').join(', ') + '.' }));
  if (c.feuille && c.feuille.length) blocs.push(el('details', { className: 'feuille' },
    el('summary', {}, el('span', { className: 'nom', textContent: 'Exercices de la feuille' })),
    el('ul', { className: 'contenu' }, ...c.feuille.map(e => el('li', { textContent: e.n + '\u00a0: ' + e.titre + (e.hors ? ' (dans l\'application seulement)' : '') }))),
    ...(c.page ? [el('p', { className: 'contenu' }, el('a', { href: SITE + c.app + '/' + c.page, target: '_blank', rel: 'noopener', textContent: 'Ouvrir les exercices de l\'application' }))] : [])));
  return blocs;
}
// --- modification : une ligne de champs par compétence, dans l'ordre du cours ---
const blocChap = n => document.querySelector('#chapitres details[data-n="' + n + '"]');
function formulaire(base) {
  const ajouts = () => R.ajouts.filter(a => a.chapitre === base.n);
  return [...base.competences.map(ligneOrigine), ...ajouts().map(ligneAjout), bouton('+ Ajouter une compétence', () => {
    // premier numéro libre du chapitre : les numéros existants ne changent jamais
    const pris = [...base.competences, ...ajouts()].map(k => +k.id.split('.')[1]);
    R.ajouts.push({ chapitre: base.n, id: base.n + '.' + (Math.max(0, ...pris) + 1), nature: 'M', texte: '', niveau: '2', exercices: [] });
    change(); dessiner();
    const l = blocChap(base.n).querySelectorAll('.ligne');
    l[l.length - 1].querySelector('textarea').focus();
  })];
}
function dessiner() {
  const vue = appliquerReglages(BASE, SEUILS, R);
  $('chapitres').replaceChildren(...BASE.map((base, i) => {
    const c = vue[i];
    // nombre de compétences de chaque niveau, sur la ligne du chapitre
    const compte = ORDRE.map(n => [n, c.competences.filter(k => cleNiveau(k) === n).length]).filter(x => x[1]);
    const d = el('details', { open: ouverts.has(base.n) }, el('summary', {}, el('span', { className: 'nom', textContent: nomChap(base) }),
      el('span', { className: 'comptes' }, ...compte.map(([n, q]) => el('span', {}, pastille(n), ' × ' + q)))));
    d.dataset.n = base.n;
    // le contenu n'est fabriqué qu'à l'ouverture
    const remplir = () => { if (d.childElementCount === 1) d.append(el('div', { className: 'contenu' }, ...(edition ? formulaire(base) : lecture(c)))); };
    if (d.open) remplir();
    d.addEventListener('toggle', () => { if (d.open) { ouverts.add(base.n); remplir(); } else ouverts.delete(base.n); });
    return d;
  }));
  document.body.classList.toggle('edition', edition);
  $('mode').textContent = edition ? 'Relire' : 'Modifier';
}
function dessinerSeuils() {
  const T = { s1a: 'Niveau 1a à partir de', s2: 'Niveau 2 à partir de', s3: 'Niveau 3 à partir de' };
  $('seuils').replaceChildren(...Object.keys(T).map(cle => {
    const i = el('input', { type: 'number', min: 0, max: 100, step: 1, value: Math.round((R.seuils[cle] ?? SEUILS[cle]) * 100) });
    i.addEventListener('change', () => {
      if (i.value === '' || !i.checkValidity()) { i.reportValidity(); return; }
      const v = +i.value / 100;
      if (v === SEUILS[cle]) delete R.seuils[cle]; else R.seuils[cle] = v;
      change(); dessiner();
    });
    return el('label', {}, T[cle] + ' ', i, ' % des sujets');
  }));
}
// --- fichier reglages.js ---
const contenu = () => "// Réglages de l'enseignant : ce fichier est enregistré par la page index.html de ce dossier (il peut aussi se modifier à la main).\n"
  + "// Il s'applique par-dessus competences.js et n'est jamais effacé par generer.py.\nwindow.REGLAGES = " + JSON.stringify(R, null, 1) + ';\n';
$('enregistrer').addEventListener('click', async () => {
  const vide = R.ajouts.find(a => !a.texte);
  if (vide) {
    edition = true; ouverts.add(vide.chapitre); dessiner();
    blocChap(vide.chapitre).scrollIntoView({ block: 'end' });
    $('etat').textContent = 'Écris le texte de la compétence ' + vide.id + ', ou supprime-la.';
    return;
  }
  if (window.showSaveFilePicker) {
    // Chrome et Edge : on choisit directement le fichier à remplacer
    try {
      const f = await showSaveFilePicker({ suggestedName: 'reglages.js', types: [{ description: 'Réglages', accept: { 'text/javascript': ['.js'] } }] });
      const e = await f.createWritable();
      await e.write(contenu()); await e.close();
    } catch (x) {
      if (x.name === 'AbortError') return;
      telecharger();
    }
  } else telecharger();
  modifie = false;
  $('enregistrer').disabled = true;
  $('etat').textContent = 'Enregistré';
});
function telecharger() {
  const a = el('a', { href: URL.createObjectURL(new Blob([contenu()], { type: 'text/javascript' })), download: 'reglages.js' });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
$('ouvrir').addEventListener('click', () => $('fichier').click());
$('fichier').addEventListener('change', async () => {
  const f = $('fichier').files[0];
  if (!f) return;
  try {
    // le fichier est lu comme des données, jamais exécuté
    const t = await f.text();
    const lu = JSON.parse(t.slice(t.indexOf('{', t.indexOf('window.REGLAGES')), t.lastIndexOf('}') + 1));
    if (lu.pour && lu.pour !== P.code) { $('etat').textContent = "Ce fichier est celui de l'autre niveau."; $('fichier').value = ''; return; }
    R = completer(lu);
    modifie = false;
    $('enregistrer').disabled = true;
    $('etat').textContent = 'Réglages ouverts';
    dessinerSeuils(); dessiner();
  } catch (x) { $('etat').textContent = "Ce fichier n'est pas un reglages.js lisible."; }
  $('fichier').value = '';
});
addEventListener('beforeunload', e => { if (modifie) e.preventDefault(); });


document.querySelector('h1').textContent = P.titre;
document.querySelector('.dossier').textContent = P.dossier;
document.querySelector('.intro').append(...P.intro.map(t => el('p', { textContent: t })));
for (const [nom, url] of P.niveaux) {
  const a = el('a', { href: url, textContent: nom });
  if (nom === P.nom) a.setAttribute('aria-current', 'page');
  document.querySelector('.niveaux').append(a);
}
$('mode').addEventListener('click', () => { edition = !edition; dessiner(); });
$('tout').addEventListener('click', () => {
  const tout = ouverts.size < BASE.length;
  ouverts.clear();
  if (tout) BASE.forEach(c => ouverts.add(c.n));
  dessiner();
  $('tout').textContent = tout ? 'Tout replier' : 'Tout déplier';
});
// sujets comptés, une ligne dépliable par année
for (const an of [...new Set(SUJETS.map(s => s.annee))]) {
  const l = SUJETS.filter(s => s.annee === an);
  $('sujets').append(el('details', {}, el('summary', {}, el('span', { className: 'nom', textContent: an }), el('span', { className: 'comptes', textContent: l.length + ' sujets' })),
    el('ul', { className: 'contenu' }, ...l.map(s => {
      const nom = s.nom || s.centre + (/^\d$/.test(s.jour) ? ', jour ' + s.jour : s.jour ? ' (' + s.jour + ')' : '');
      return el('li', {}, s.url ? el('a', { href: s.url, target: '_blank', rel: 'noopener', textContent: nom }) : nom, ' : ' + s.exercices.map(e => e.titre).join(' ; '));
    }))));
}
$('enregistrer').disabled = true;
dessinerSeuils(); dessiner();
