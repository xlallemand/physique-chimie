// Génère docs/comparaison-incertitudes.html : comparaison des 4 applications sur les incertitudes.
//
// Usage (depuis la racine du dépôt) :  node docs/outils/comparer-incertitudes/generer.js
//
// À relancer après une modification de l'une des 4 applications :
//   - les textes (cours, « À toi », questions, fiches, exercices) sont relevés dans les pages ouvertes par Chromium ;
//   - « identique » est CALCULÉ à partir de ces textes, jamais écrit à la main ;
//   - les phrases de synthèse et la mise en correspondance des notions sont dans contenu.js ;
//   - la présentation est dans modele.html.
'use strict';
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const DEPOT = path.resolve(__dirname, '../../..'), RACINE = path.join(DEPOT, 'applications');   // RACINE : dossier des applications
const APPS = { spe: 'incertitudes-TSpe', sti: 'incertitudes-TSTI2D', pre: 'incertitudes-1re', sec: 'incertitudes-2de' };
const lire = f => fs.readFileSync(path.join(RACINE, f), 'utf8');

/* ---------- Script injecté : relève les textes donnés aux moteurs COURS et INC ---------- */
function espion() {
  let g = 1;                                   // tirage au hasard toujours identique : les pages sont comparables
  Math.random = () => (g = (g * 16807) % 2147483647) / 2147483647;
  const R = window.__R = { etapes: [], serie: null };
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  // HTML -> lignes de texte (indices et exposants gardés ; figure : ses textes)
  function lignes(html) {
    const d = typeof html === 'string' ? Object.assign(document.createElement('div'), { innerHTML: html }) : html, L = [''];
    const nl = () => { if (L[L.length - 1].trim()) L.push(''); };
    const inl = n => { const s = L.splice(0, L.length, ''); [...n.childNodes].forEach(v); const t = L.join(' ').replace(/[ \n\t]+/g, ' ').trim(); L.splice(0, L.length, ...s); return t; };
    function v(n) {
      if (n.nodeType === 3) {
        const pre = n.parentElement && n.parentElement.closest('pre');
        if (pre) esc(n.data).split('\n').forEach((x, i) => { if (i) nl(); L[L.length - 1] += x; });
        else L[L.length - 1] += esc(n.data.replace(/[ \n\t]+/g, ' '));
        return;
      }
      if (n.nodeType !== 1) return;
      const c = n.classList, T = n.tagName.toLowerCase();
      if (T === 'svg') {
        if (n.getAttribute('aria-hidden') === 'true' && !n.querySelector('text')) return;
        const t = [...n.querySelectorAll('text')].map(x => x.textContent.trim()).filter(Boolean).join(' ');
        nl(); L[L.length - 1] = '▦ ' + esc(t.length > 170 ? t.slice(0, 170) + '…' : t || n.getAttribute('aria-label') || 'figure'); L.push(''); return;
      }
      if (/^(style|script|button|input|select|canvas)$/.test(T) || c.contains('er-actions') || c.contains('calc-icone') || c.contains('er-badge')) return;
      if (c.contains('fr') && n.children.length === 2) { const p = x => (/[ \u00a0][+−×][ \u00a0]/.test(x) ? '(' + x + ')' : x); L[L.length - 1] += p(inl(n.children[0])) + '\u00a0/\u00a0' + p(inl(n.children[1])); return; }
      if (c.contains('inc-par')) { L[L.length - 1] += '(' + inl(n) + ')'; return; }
      if (c.contains('racine')) { const x = inl(n).replace(/^√\s*/, ''); L[L.length - 1] += '√' + (/^[\w,]+$/.test(x) ? x : '(' + x + ')'); return; }
      if (T === 'sub' || T === 'sup') { L[L.length - 1] += '<' + T + '>' + inl(n) + '</' + T + '>'; return; }
      if (T === 'br') { nl(); return; }
      if (T === 'tr') { nl(); L[L.length - 1] = [...n.children].map(inl).join(' | '); L.push(''); return; }
      const bloc = /^(p|div|li|ul|ol|h\d|section|table|figure|thead|tbody|header|pre)$/.test(T);
      if (bloc) nl();
      [...n.childNodes].forEach(v);
      if (bloc) nl();
    }
    [...d.childNodes].forEach(v);
    return L.map(x => x.replace(/[\u200b\u2060]/g, '').replace(/[ \n\t]+/g, ' ').trim()).filter(Boolean);
  }
  R.lignes = lignes;
  const tx = h => lignes(String(h)).join(' ');
  // une partie de question : ? énoncé, ✓ bonne réponse, ○ autre choix, • ligne d'une grille, ➤ correction
  function partie(p0) {
    const p = p0.src || p0, l = ['? ' + tx(p.q || p.label || '')];
    if (p.options && p.type !== 'grille') { const b = [].concat(p.bonne); p.options.forEach(o => l.push((b.includes(o.id) ? '✓ ' : '○ ') + tx(o.label))); }
    if (p.type === 'grille' && p.lignes) p.lignes.forEach(x => { const o = (p.options || []).find(o => o.id === x.bonne); l.push('• ' + tx(x.label) + ' → ' + (o ? tx(o.label) : x.bonne)); });
    let s = ''; try { s = p.solution || p.correction || ''; } catch (e) { s = ''; }
    if (typeof s !== 'function') lignes(String(s)).forEach(x => l.push('➤ ' + x));
    return l;
  }
  function item(t) {
    const l = t.enonce ? lignes(String(t.enonce)) : [];
    if (t.figure) { const z = document.createElement('div'); try { t.figure(z); l.push(...lignes(z)); } catch (e) { l.push('▦ figure'); } }
    (typeof t.parties === 'function' ? t.parties() : t.parties || []).forEach(p => l.push(...partie(p)));
    return l;
  }
  R.item = item;
  let vC, vI;
  Object.defineProperty(window, 'COURS', { configurable: true, get: () => vC, set(x) {
    vC = x; const P = x.Cours.prototype, a = P.ajouter, c = P.carte, t = P.aToi, der = () => R.etapes[R.etapes.length - 1];
    P.carte = function (titre) { R.etapes.push({ t: tx(titre), l: [], q: [] }); return c.call(this, titre); };
    P.ajouter = function (z, h) { if (!/er-suite/.test(h)) der().l.push(...lignes(h)); return a.call(this, z, h); };
    P.aToi = function (z, items, tt) { items.forEach(i => der().q.push({ t: tx(i.titre || 'À toi'), l: item(i) })); return t.call(this, z, items, tt); };
  } });
  Object.defineProperty(window, 'INC', { configurable: true, get: () => vI, set(x) {
    vI = x; const s = x.serie, vc = x.versCours;
    x.versCours = p => Object.assign(vc(p), { src: p });
    x.serie = function (o) { g = 7; R.serie = o.questions('').map(q => ({ t: tx(q.theme || ''), l: item(q) })); g = 7; return s.apply(this, arguments); };
  } });
}

/* ---------- Relevé d'une page ---------- */
async function relever(nav, dossier, fichier, erreurs) {
  const c = await nav.newContext({ viewport: { width: 1280, height: 900 } });
  await c.route(/^https?:/, r => r.abort());
  await c.addInitScript(espion);
  const p = await c.newPage();
  p.on('pageerror', e => erreurs.push(`${dossier}/${fichier} : ${e.message}`));
  await p.goto('file://' + path.join(RACINE, dossier, 'modules', fichier));
  await p.waitForFunction(() => window.INC && document.querySelector('.er-titre'));
  const r = await p.evaluate(fiche => {
    const R = window.__R, L = R.lignes, t = document.querySelector('.crs-tout'); if (t) t.click();
    const o = { titre: L(document.querySelector('.er-titre')).join(' ') };
    if (R.etapes.length) o.blocs = R.etapes;
    else if (R.serie) o.blocs = R.serie;
    else if (fiche) o.blocs = [...document.querySelectorAll('#fiche section')].map(s => ({ t: L(s.querySelector('h3')).join(' '), l: L(s).slice(1) }));
    else if (INC.EXERCICES) o.blocs = INC.EXERCICES.map(e => ({ t: L(e.titre).join(' '), l: R.item({ enonce: e.contexte, parties: e.parties }) }));
    else o.blocs = [{ t: o.titre, l: L(document.querySelector('.er-page')) }];
    return o;
  }, /^fiche/.test(fichier));
  await c.close();
  return r;
}

module.exports = { DEPOT, RACINE, APPS, lire, relever };   // réutilisés par comparateur.js

if (require.main === module) (async () => {
  const nav = await chromium.launch(), textes = {}, erreurs = [], file = [];
  for (const [a, d] of Object.entries(APPS)) { textes[a] = {}; for (const f of fs.readdirSync(path.join(RACINE, d, 'modules')).filter(f => f.endsWith('.html')).sort()) file.push([a, d, f]); }
  await Promise.all(Array.from({ length: 6 }, async () => { let x; while ((x = file.shift())) textes[x[0]][x[2].replace('.html', '')] = await relever(nav, x[1], x[2], erreurs); }));
  await nav.close();
  if (erreurs.length) { console.error(erreurs.join('\n')); process.exit(1); }

  /* ---------- Quelles pages chargent quel fichier de incertitudes-TSpe/modules/ ---------- */
  const fichiers = {};
  for (const [a, d] of Object.entries(APPS)) for (const f of [`${d}/index.html`].concat(fs.readdirSync(path.join(RACINE, d, 'modules')).filter(f => f.endsWith('.html')).map(f => `${d}/modules/${f}`)))
    for (const m of lire(f).matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)) {
      const r = path.relative(RACINE, path.resolve(RACINE, path.dirname(f), m[1]));
      if (!/^incertitudes/.test(r)) continue;
      const o = fichiers[r] = fichiers[r] || { ko: Math.round(fs.statSync(path.join(RACINE, r)).size / 1024), n: {} };
      o.n[a] = (o.n[a] || 0) + 1;
    }

  /* ---------- Code recopié entre la Tle spé et la STI2D : lignes identiques des scripts de page ---------- */
  const corps = f => { const s = lire(f); return s.slice(s.indexOf('<div id="app-nav">')).split('\n'); };
  const copies = [];
  for (const [a, b] of [...'module_1_cours module_1_questions module_2_cours module_2_calculatrice module_2_questions module_3a_cours module_3b_cours module_3b2_cours module_3_questions module_4_questions module_4b_cours fiche_1 fiche_2 fiche_3 fiche_4'.split(' ').map(x => [x, x]), ['module_4a_cours', 'module_5a_cours'], ['module_5', 'module_6']]) {
    const A = corps(`incertitudes-TSpe/modules/${a}.html`), B = new Set(corps(`incertitudes-TSTI2D/modules/${b}.html`)), n = x => x.reduce((s, l) => s + l.trim().length, 0);
    const tot = n(A), com = n(A.filter(l => B.has(l)));
    copies.push({ a, b, ko: +(com / 1024).toFixed(1), pct: Math.round(com / tot * 100) });
  }

  const contenu = require('./contenu.js');
  // chaque référence « page#étape » doit exister
  const manque = [];
  contenu.LIGNES.forEach(l => (l.etapes || []).forEach(e => Object.keys(APPS).forEach(a => { if (typeof e[a] === 'string') { const [p, i] = contenu.ref(e[a]); if (!textes[a][p] || !textes[a][p].blocs[i]) manque.push(`${l.t} : ${a} ${e[a]}`); } })));
  if (manque.length) { console.error('Références introuvables :\n' + manque.join('\n')); process.exit(1); }
  // chaque étape, question, fiche ou exercice doit être rangé dans une ligne du tableau
  const vus = new Set();
  contenu.LIGNES.forEach(l => (l.etapes || []).forEach(e => Object.keys(APPS).forEach(a => { if (typeof e[a] === 'string') vus.add(a + ' ' + contenu.ref(e[a]).join('#')); })));
  Object.keys(APPS).forEach(a => Object.keys(textes[a]).forEach(p => textes[a][p].blocs.forEach((b, i) => { if (!vus.has(`${a} ${p}#${i}`) && !/_(simulation|outil)$/.test(p)) console.warn(`Pas rangé dans le tableau : ${a} ${p}#${i} ${b.t}`); })));

  const donnees = { date: new Date().toISOString().slice(0, 10), textes, fichiers, copies, ...contenu, LIGNES: contenu.LIGNES.map(l => ({ ...l, lien: l.lien && Object.fromEntries(Object.entries(l.lien).map(([a, x]) => [a, contenu.ref(x)[0]])), etapes: (l.etapes || []).map(e => { const r = { ...e }; Object.keys(APPS).forEach(a => { if (typeof e[a] === 'string') r[a] = contenu.ref(e[a]); }); return r; }) })) };
  const json = JSON.stringify(donnees).replace(/<\//g, '<\\/').replace(/<!--/g, '<\\!--');
  fs.writeFileSync(path.join(DEPOT, 'docs/comparaison-incertitudes.html'), lire('../docs/outils/comparer-incertitudes/modele.html').replace('/*DONNEES*/null', () => json));
  console.log('docs/comparaison-incertitudes.html :', Math.round(json.length / 1024), 'Ko de données,', contenu.LIGNES.length, 'lignes');
})();
