// Test local : application avec entraînement (Calcul numérique), deux activités pour deux notes.
// 1. professeur : règle l'activité sur « Puissances de 10 » (note par compétences), la duplique dans Éléa,
//    règle la copie sur « Conversions » (meilleure séance, compétences imposées) ;
// 2. élève : séance notée dans la première ; dans la copie, entraînement sur Puissances de 10 (aucune note), puis séance notée ;
// 3. carnet : deux notes, une par activité ; la première n'a pas bougé.
// Lancement : NODE_PATH=$(npm root -g) node deux-notes.js <cm de l'activité> <dossier captures>
//   (activité calcul-numerique fraîchement restaurée par restaurer.php)
const { chromium } = require('playwright');
const BASE = 'http://localhost:8080';
const [CM, OUT] = process.argv.slice(2);
let ko = 0;
const verif = (nom, ok, detail) => { if (!ok) ko++; console.log((ok ? '  ok  ' : '  KO  ') + nom + (detail !== undefined ? ' : ' + detail : '')); };
const err = [], net = t => t.replace(/\s+/g, ' ').trim();

async function connecter(b, login, taille) {
  const p = await (await b.newContext({ viewport: taille || { width: 1280, height: 900 } })).newPage();
  p.on('pageerror', e => err.push(login + ' : ' + e));
  p.on('console', m => { if (m.type() === 'error') err.push(login + ' : ' + m.text()); });
  await p.goto(BASE + '/login/index.php');
  await p.fill('#username', login);
  await p.fill('#password', login[0].toUpperCase() + login.slice(1) + '1234!');
  await Promise.all([p.waitForURL(u => !u.pathname.includes('/login')), p.click('#loginbtn')]);
  return p;
}
async function ouvrir(p, cm) {
  await p.goto(BASE + '/mod/scorm/view.php?id=' + cm);
  if (!p.url().includes('player')) await p.click('#scormviewform input[type=submit], form[action*="player"] [type=submit]');
  for (let i = 0; i < 60; i++) {
    const f = p.frame({ url: /elea\/lanceur\.html/ });
    if (f && await f.locator('#reglages .epr, #appli').count().catch(() => 0)) { await p.waitForTimeout(900); return f; }
    await p.waitForTimeout(200);
  }
  throw new Error('lanceur non affiché');
}
const seg = (f, groupe, v) => f.click('[data-groupe="' + groupe + '"] [data-v="' + v + '"]');
async function enregistrer(f) {
  await f.click('text=Enregistrer pour les élèves');
  await f.waitForSelector('.epr-etat.ok, .epr-etat.ko', { timeout: 40000 });
  verif('enregistrement', await f.locator('.epr-etat.ok').count() === 1, net(await f.locator('.epr-regle').textContent()));
}
const appli = p => p.frame({ url: /calcul-numerique\/(index|modules\/)/ });
// séance ou entraînement (theme : bouton du thème) ; reussies : nombre de questions réussies, les autres sont passées ou affichées ; compétences posées
async function seance(p, ancre, theme, reussies) {
  let a = appli(p);
  await a.goto(a.url().replace(/(index\.html|modules\/).*$/, '') + 'modules/seance.html' + ancre);
  await p.waitForTimeout(500);
  a = appli(p);
  if (theme) await a.click('.cn-themes button:has-text("' + theme + '")');
  await a.click('text=Commencer →');
  const L = [];
  for (;;) {
    await p.waitForTimeout(150);
    L.push(await a.evaluate(() => CN.questionEnCours.comp));
    // question « réussie » : réponses données dans l'ordre des parties (nombres au clavier, choix à la souris)
    if (L.length <= reussies) {
      for (let i = 0; i < 6 && !(await a.locator('.cn-suite button').count()); i++) {
        const r = await a.evaluate(() => {
          const L = document.querySelectorAll('.cn-partie'), p = CN.questionEnCours.parties[L.length - 1];
          if (p.type === 'choix') { L[L.length - 1].querySelectorAll('.cn-choix button')[p.options.findIndex(o => o.id === p.bonne)].click(); return null; }
          return p.entier ? String(p.v) : p.forme === 'dec' ? Number(p.v).toFixed(12).replace(/\.?0+$/, '') : Number(p.v).toExponential(p.cs ? p.cs - 1 : 10).replace(p.cs ? '' : /\.?0+(?=e)/, '').replace('+', '');
        });
        if (r !== null) { await a.locator('.cn-champ').last().focus(); await p.keyboard.type(r.replace('.', ',')); await p.keyboard.press('Enter'); }
        await p.waitForTimeout(100);
      }
    }
    if (!(await a.locator('.cn-suite button').count())) await a.locator('button:has-text("Passer"), button:has-text("Afficher la solution")').first().click();
    const s = a.locator('.cn-suite .btn-primary').last(), fin = /résultat/.test(await s.textContent());
    await s.click();
    if (fin) break;
  }
  await p.waitForTimeout(1500);
  return L.join(' ');
}
const note = f => f.evaluate(() => String(parent.API.LMSGetValue('cmi.core.score.raw')));
// notes du carnet de l'élève : { nom de l'activité: note }
async function carnet(p, cours) {
  await p.goto(BASE + '/grade/report/user/index.php?id=' + cours);
  return p.evaluate(() => Object.fromEntries([...document.querySelectorAll('.user-grade tr')].map(l => [l.querySelector('a[href*="/mod/scorm/"]'), l.querySelector('td.column-grade')]).filter(x => x[0] && x[1]).map(x => [x[0].textContent.trim(), x[1].textContent.trim()])));
}

(async () => {
  const b = await chromium.launch();
  const [pp, p] = await Promise.all([connecter(b, 'prof'), connecter(b, 'eleve', { width: 390, height: 844 })]);
  console.log('1. professeur : Puissances de 10');
  let f = await ouvrir(pp, CM);
  await seg(f, 'Ce que tu notes', 'P');
  await seg(f, 'Séances', 1);
  await enregistrer(f);
  await pp.goto(BASE + '/mod/scorm/view.php?id=' + CM);
  const cours = await pp.evaluate(() => M.cfg.courseId), cle = await pp.evaluate(() => M.cfg.sesskey);
  await pp.goto(BASE + '/course/view.php?id=' + cours);
  const avant = await pp.evaluate(() => [...document.querySelectorAll('a[href*="/mod/scorm/view.php"]')].map(a => +/id=(\d+)/.exec(a.href)[1]));
  await pp.goto(BASE + '/course/mod.php?duplicate=' + CM + '&sesskey=' + cle);
  await pp.goto(BASE + '/course/view.php?id=' + cours);
  const cm2 = await pp.evaluate(av => [...document.querySelectorAll('a[href*="/mod/scorm/view.php"]')].map(a => +/id=(\d+)/.exec(a.href)[1]).find(x => av.indexOf(x) < 0), avant);
  verif('activité dupliquée', !!cm2, CM + ' → ' + cm2);
  f = await ouvrir(pp, cm2);
  verif('copie : mêmes réglages au départ', await f.locator('[data-groupe="Ce que tu notes"] [data-v="P"]').getAttribute('aria-pressed') === 'true');
  await seg(f, 'Ce que tu notes', 'C');
  await seg(f, 'Note', 'seances');
  await seg(f, 'Qui choisit les compétences', 'impose');
  for (const x of ['indice', 'exemple', 'solution']) await f.uncheck('[data-cle="' + x + '"]');
  await enregistrer(f);
  await pp.goto(BASE + '/my/');

  console.log('2. élève');
  let g = await ouvrir(p, CM);
  if (await appli(p).locator('[data-passer]').count()) await appli(p).click('[data-passer]');
  let c = await seance(p, '', null, 5);
  const n1 = await note(g);
  verif('première activité : séance notée', /^(PU\d ?)+$/.test(c) && +n1 > 0, c + ' → ' + n1 + '/20');
  await p.goto(BASE + '/my/');
  g = await ouvrir(p, cm2);
  if (await appli(p).locator('[data-passer]').count()) await appli(p).click('[data-passer]');
  verif('copie : travail demandé', /Conversions/.test(await appli(p).locator('.cn-travail').textContent()), net(await appli(p).locator('.cn-travail').textContent()));
  c = await seance(p, '#entrainement', 'Puissances de 10', 2);
  verif('entraînement sur Puissances de 10 : pas de note', /^(PU\d ?)+$/.test(c) && await note(g) === '', c);
  c = await seance(p, '', null, 3);
  const n2 = await note(g);
  verif('séance notée sur Conversions', /^((PR|CV)\d+ ?)+$/.test(c) && +n2 >= 0 && n2 !== '', c + ' → ' + n2 + '/20');
  await p.screenshot({ path: OUT + '/deux-notes.png' });
  await seance(p, '#entrainement', 'Puissances de 10', 0);
  verif('nouvel entraînement raté : note inchangée', await note(g) === n2, await note(g));
  await p.goto(BASE + '/my/');
  g = await ouvrir(p, cm2);
  verif('progression retrouvée', await g.evaluate(() => JSON.parse(ELEA.stockage.getItem('calcul-numerique-suivi')).notes.map(x => x[1]).join('')) === 'ese');
  await p.goto(BASE + '/my/');

  console.log('3. carnet');
  const k = await carnet(p, cours), v = Object.values(k).map(x => parseFloat(x.replace(',', '.')));
  verif('deux notes, une par activité', v.length === 2 && v.indexOf(+n1) >= 0 && v.indexOf(+n2) >= 0, JSON.stringify(k));
  console.log('erreurs console :', err.filter(x => !/unload is not allowed|404/.test(x)));
  console.log(ko ? ko + ' KO' : 'tout est passé');
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
