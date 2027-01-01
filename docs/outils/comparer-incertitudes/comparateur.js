// Génère docs/comparateur-incertitudes.html : les 4 applications sur les incertitudes, côte à côte dans un seul menu.
//
// Usage (depuis la racine du dépôt) :  node docs/outils/comparer-incertitudes/comparateur.js
//
// À relancer après une modification de l'une des 4 applications :
//   - les pages affichées sont les vraies pages des applications (HTML, CSS et JavaScript copiés dans le fichier,
//     qui s'ouvre donc seul, sans le reste du dépôt) ;
//   - « = » (mot pour mot) et « ≈ » sont calculés à partir des textes relevés dans les pages ;
//   - le menu et les résumés sont rédigés dans comparateur-contenu.js ;
//   - la présentation est dans comparateur-modele.html.
'use strict';
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const { DEPOT, RACINE, APPS, lire, relever } = require('./generer.js');
const { ref } = require('./contenu.js'), { THEMES, ORDRE } = require('./comparateur-contenu.js');
const NIV = ORDRE;                                // sec, pre, spe, sti

/* ---------- Espaces insécables des textes rédigés ---------- */
const N = '\u00a0';
const typo = s => s.replace(/ ([:;?!»=/×→≤%Ω])/g, N + '$1').replace(/([«=/×≤±]) /g, '$1' + N).replace(/(type) (?=[AB]\b)/g, '$1' + N)
  .replace(/(\d) (?=\d{3}\b|[a-zA-Zµ°Ω]{1,3}\b)/g, '$1' + N).replace(/\b([uxnzΔ]) (?=\()/g, '$1' + N);
const typer = v => (typeof v === 'string' ? typo(v) : Array.isArray(v) ? v.map(typer)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typer(x)])) : v);

/* ---------- 'm3bc#1' -> { page: 'module_3b_cours', e: [1] } ---------- */
function cible(r) {
  const [p, e] = r.split('#');
  return { page: ref(p + '#0')[0], e: e === undefined ? null : e.split(',').map(Number) };
}

/* ---------- Plan de chaque application (inc.js + plan.js) : numéro du module, nom du sous-module ---------- */
async function lirePlans(nav) {
  const plans = {};
  for (const a of NIV) {
    const p = await nav.newPage();
    await p.route(/^https?:/, r => r.abort());
    await p.goto('file://' + path.join(RACINE, APPS[a], 'index.html'));
    plans[a] = await p.evaluate(() => {
      const o = {}, G = { cours: 'Cours', questions: 'Questions', simulation: 'Simulateur' };
      INC.PLAN.forEach(m => {
        (m.parties || []).forEach(x => Object.keys(G).forEach(g => {
          if (x[g]) { const nom = (x.noms && x.noms[g]) || `${G[g]} : ${x.nom.charAt(0).toLowerCase()}${x.nom.slice(1)}`; o[x[g]] = { m: m.n, titre: m.titre, nom, l: (/^Cours ([a-z])\s:/.exec(nom) || [])[1] || '' }; }
        }));
        // page ↗ d'une autre application (simulateur « Répéter une mesure ») : rangée sous le nom de cette application
        (m.parties || []).forEach(x => { if (x.externe) o[x.externe.app] = { m: m.n, titre: m.titre, nom: x.externe.nom, l: '', externe: `${x.externe.app}/${x.externe.page}.html` }; });
        if (m.fiche) o[m.fiche] = { m: m.n, titre: m.titre, nom: 'Fiche récapitulative', l: '' };
        if (m.exercices) o[m.exercices] = { m: m.n, titre: m.titre, nom: m.exNom, l: '' };
      });
      return o;
    });
    await p.close();
  }
  return plans;
}

/* ---------- Une page : ses fichiers (copiés une seule fois) et son contenu ---------- */
const fichiers = {}, numeros = {};
function fichier(rel) {
  if (!(rel in numeros)) { numeros[rel] = Object.keys(numeros).length; fichiers[numeros[rel]] = lire(rel); }
  return numeros[rel];
}
// adresse : page HTML, depuis la racine du dépôt. Scripts de l'en-tête, puis de la fin de page (corps) : numéro d'un fichier, ou code écrit dans la page
function paquet(adresse) {
  const s = lire(adresse), res = m => fichier(path.posix.normalize(`${path.posix.dirname(adresse)}/${m}`));
  const tete = s.slice(0, s.indexOf('</head>')), fin = [];
  const o = {
    html: /<html([^>]*)>/.exec(s)[1],
    css: [...tete.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map(m => res(m[1])),
    js: [...tete.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)].map(m => (m[1] ? res(m[1]) : m[2])),
    style: [...tete.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n'),
    corps: s.slice(s.indexOf('<body>') + 6, s.lastIndexOf('</body>')).replace(/<script src="([^"]+)"><\/script>\s*/g, (t, m) => { fin.push(res(m)); return ''; }),
    fin,
  };
  const reste = o.corps.match(/<script src=|<img |url\((?!["']?data:)/);
  if (reste) throw new Error(`${adresse} : ressource non copiée (${reste[0]})`);
  return o;
}

(async () => {
  const nav = await chromium.launch(), textes = {}, erreurs = [], pages = {}, file = [];
  const plans = await lirePlans(nav);
  const themes = THEMES.map(t => ({ t: typo(t.t), l: t.l.map(r => ({
    t: typo(r.t), type: r.type || 'cours', v: r.v, i: typer(r.i),
    p: r.p.split(' ').map(x => (x === '-' ? null : cible(x))),
  })) }));

  // chaque page du menu doit exister, chaque page des applications doit être dans le menu
  themes.forEach(t => t.l.forEach(r => r.p.forEach((c, k) => {
    if (!c) return;
    if (!plans[NIV[k]][c.page]) erreurs.push(`${r.t} : page inconnue ${NIV[k]} ${c.page}`);
    pages[`${NIV[k]}/${c.page}`] = null;
  })));
  NIV.forEach(a => Object.keys(plans[a]).forEach(p => { if (!(`${a}/${p}` in pages)) erreurs.push(`Page absente du menu : ${a} ${p}`); }));

  Object.keys(pages).forEach(c => { const [a, p] = c.split('/'); const ext = plans[a][p].externe; pages[c] = { ...plans[a][p], ...paquet(ext || `${APPS[a]}/modules/${p}.html`) }; pages[c].nom = typo(pages[c].nom); pages[c].titre = typo(pages[c].titre); textes[a] = textes[a] || {}; if (ext) textes[a][p] = { titre: pages[c].titre, blocs: [{ t: pages[c].nom, l: [] }] }; else file.push([a, p]); });
  await Promise.all(Array.from({ length: 6 }, async () => { let x; while ((x = file.shift())) textes[x[0]][x[1]] = await relever(nav, APPS[x[0]], x[1] + '.html', erreurs); }));
  await nav.close();

  // chaque étape de cours, partie de fiche et question doit être rangée dans une ligne du menu
  const vus = new Set();
  themes.forEach(t => t.l.forEach(r => r.p.forEach((c, k) => {
    if (!c) return;
    const a = NIV[k];
    (c.e || []).forEach(e => { if (!textes[a][c.page].blocs[e]) erreurs.push(`${r.t} : ${a} ${c.page}#${e} n'existe pas`); vus.add(`${a} ${c.page}#${e}`); });
    if (r.type === 'questions') r.i.forEach(i => [].concat(i.q[k]).forEach(q => { if (q !== '-') vus.add(`${a} ${c.page}#${q}`); }));
    if (r.type === 'exercices') r.i.forEach(i => ((i.x[a]) || []).forEach(x => vus.add(`${a} ${c.page}#${x[0] - 1}`)));
  })));
  Object.keys(textes).forEach(a => Object.keys(textes[a]).forEach(p => textes[a][p].blocs.forEach((b, i) => {
    if (!/^À retenir/.test(b.t) && !vus.has(`${a} ${p}#${i}`)) erreurs.push(`Pas rangé dans le menu : ${a} ${p}#${i} ${b.t}`);
  })));
  if (erreurs.length) { console.error(erreurs.join('\n')); process.exit(1); }

  /* ---------- « = » : textes identiques ; les questions tirées au hasard ne le sont jamais au mot près ---------- */
  themes.forEach(t => t.l.forEach(r => {
    const tx = r.p.map((c, k) => c && r.type !== 'questions' && r.type !== 'exercices'
      ? JSON.stringify(c.e.map(e => { const b = textes[NIV[k]][c.page].blocs[e]; return [b.l, (b.q || []).map(q => [q.t, q.l])]; })) : null);
    r.eg = r.p.map((_, i) => r.p.map((_, j) => i !== j && tx[i] !== null && tx[i] === tx[j]));   // eg[i][j] : mot pour mot
  }));

  const json = JSON.stringify({ niv: NIV, themes, pages, fichiers }).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ');
  const theme = lire('assets/theme.css');
  const html = lire('../docs/outils/comparer-incertitudes/comparateur-modele.html').replace('/*THEME*/', () => theme).replace('/*DONNEES*/null', () => json);
  fs.writeFileSync(path.join(DEPOT, 'docs/comparateur-incertitudes.html'), html);
  console.log('docs/comparateur-incertitudes.html :', Math.round(html.length / 1024), 'Ko,', Object.keys(pages).length, 'pages,', themes.reduce((s, t) => s + t.l.length, 0), 'lignes de menu');
})();
