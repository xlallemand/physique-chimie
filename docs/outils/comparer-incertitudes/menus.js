// Génère docs/comparateur-menus-incertitudes.html : les menus des 4 applications sur les incertitudes, côte à côte,
// chaque module et chaque page à sa vraie place, reliés d'un menu à l'autre.
//
// Usage (depuis la racine du dépôt) :  node docs/outils/comparer-incertitudes/menus.js
//
//   - modules, pages, noms, ordre et icônes sont relevés dans le vrai sommaire de chaque application ;
//   - les liens entre pages viennent de THEMES (comparateur-contenu.js) : même ligne = même sujet, même lettre = même version ;
//   - la présentation est dans menus-modele.html.
'use strict';
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const { DEPOT, RACINE, APPS, lire } = require('./generer.js');
const { ref } = require('./contenu.js'), { THEMES, ORDRE } = require('./comparateur-contenu.js');
const NIV = ORDRE;                                // sec, pre, spe, sti

(async () => {
  /* ---------- Vrai sommaire de chaque application ---------- */
  const nav = await chromium.launch(), menus = [], erreurs = [];
  for (const a of NIV) {
    const p = await nav.newPage({ viewport: { width: 1280, height: 900 } });
    p.on('pageerror', e => erreurs.push(`${APPS[a]} : ${e.message}`));
    await p.route(/^https?:/, r => r.abort());
    await p.goto('file://' + path.join(RACINE, APPS[a], 'modules/module_1_cours.html'));
    await p.waitForSelector('.som-smod');
    menus.push(await p.evaluate(() => [...document.querySelectorAll('.som-smod')].map(m => ({
      n: m.querySelector('.som-snum').textContent,
      t: m.querySelector('.som-st').textContent,
      p: [...m.querySelectorAll('.som-page')].map(l => {
        const ic = l.querySelector('.ic').textContent;
        return { cle: l.dataset.externe ? l.dataset.externe.split('/')[0] : l.getAttribute('href').replace(/\.html.*$/, ''), ic, t: (l.dataset.externe ? l.querySelector('.som-ext-t').firstChild : l).textContent.slice(l.dataset.externe ? 0 : ic.length) };
      }),
    }))));
    await p.close();
  }
  await nav.close();

  /* ---------- Lignes de THEMES traitées par chaque page : { n° de ligne: version } ---------- */
  const pages = {};
  menus.forEach((m, k) => m.forEach(x => x.p.forEach(p => { p.id = `${k}/${p.cle}`; p.r = {}; pages[p.id] = p; })));
  let nl = 0;
  THEMES.forEach(t => t.l.forEach(l => {
    l.p.split(' ').forEach((x, k) => {
      if (x === '-') return;
      const p = pages[`${k}/${ref(x.split('#')[0] + '#0')[0]}`];
      if (p) p.r[nl] = l.v[k]; else erreurs.push(`${l.t} : ${NIV[k]} ${x} n'est pas dans le menu`);
    });
    nl++;
  }));
  Object.values(pages).forEach(p => { if (!Object.keys(p.r).length) erreurs.push(`Page sans correspondance rédigée : ${p.id}`); });
  if (erreurs.length) { console.error(erreurs.join('\n')); process.exit(1); }

  /* ---------- Liens : 'meme' (même page), 'partie' (une partie est la même), 'autre' (même sujet, traité autrement) ---------- */
  const liens = [], l = Object.values(pages);
  l.forEach(a => l.forEach(b => {
    if (a.id[0] >= b.id[0]) return;
    const A = Object.keys(a.r), B = Object.keys(b.r), com = A.filter(i => i in b.r), eg = com.filter(i => a.r[i] === b.r[i]);
    if (com.length) liens.push({ a: a.id, b: b.id, r: com.map(Number), g: eg.length === A.length && eg.length === B.length ? 'meme' : eg.length ? 'partie' : 'autre' });
  }));
  l.forEach(p => {
    const g = liens.filter(x => x.a === p.id || x.b === p.id).map(x => x.g);
    p.g = g.includes('meme') ? 'meme' : g.length ? 'commun' : 'seul';
    p.r = Object.keys(p.r).map(Number); delete p.cle;
  });

  const json = JSON.stringify({ menus, liens }).replace(/</g, '\\u003c');
  const html = lire('../docs/outils/comparer-incertitudes/menus-modele.html').replace('/*THEME*/', () => lire('assets/theme.css')).replace('/*DONNEES*/null', () => json);
  fs.writeFileSync(path.join(DEPOT, 'docs/comparateur-menus-incertitudes.html'), html);
  console.log('docs/comparateur-menus-incertitudes.html :', Math.round(html.length / 1024), 'Ko,', l.length, 'pages,', liens.length, 'liens');
})();
