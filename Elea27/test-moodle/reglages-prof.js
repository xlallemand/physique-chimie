// Test local : réglages du professeur d'une application mobile (Équations en physique) dans l'activité SCORM.
// 1. professeur : panneau à l'ouverture, réglages changés, essai comme un élève, enregistrement, relecture ;
// 2. élève : l'application suit chaque réglage, séances jouées, note seulement quand les séances demandées sont faites ;
// 3. professeur : passe à la note par compétences ; l'élève rouvre : progression gardée, note recalculée ;
// 4. élève : ne peut pas écrire les réglages ; Éléa ne répond pas : derniers réglages connus.
// Lancement : NODE_PATH=$(npm root -g) node reglages-prof.js <cm de l'activité> <dossier captures>
//   (activité fraîchement restaurée par restaurer.php, élève « eleve » qui ne l'a jamais ouverte)
const { chromium } = require('playwright');
const BASE = 'http://localhost:8080';
const [CM, OUT] = process.argv.slice(2);
const CLE = 'equations-physique-mobile-';
let ko = 0;
const verif = (nom, ok, detail) => { if (!ok) ko++; console.log((ok ? '  ok  ' : '  KO  ') + nom + (detail !== undefined ? ' : ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : '')); };
const err = [];

async function connecter(b, login, taille) {
  const p = await (await b.newContext({ viewport: taille || { width: 1280, height: 900 } })).newPage();
  p.on('pageerror', e => err.push(login + ' : ' + e));
  p.on('response', x => { if (x.status() >= 400) err.push(login + ' : ' + x.status() + ' ' + x.url()); });
  p.on('console', m => { if (m.type() === 'error') err.push(login + ' : ' + m.text()); });
  await p.goto(BASE + '/login/index.php');
  await p.fill('#username', login);
  await p.fill('#password', login[0].toUpperCase() + login.slice(1) + '1234!');
  await Promise.all([p.waitForURL(u => !u.pathname.includes('/login')), p.click('#loginbtn')]);
  return p;
}
// ouvre l'activité (le professeur passe par « Entrer ») ; cadre du lanceur
async function ouvrir(p) {
  await p.goto(BASE + '/mod/scorm/view.php?id=' + CM);
  if (!p.url().includes('player')) await p.click('#scormviewform input[type=submit], form[action*="player"] [type=submit]');
  await p.waitForSelector('#scorm_object');
  for (let i = 0; i < 50; i++) {
    const f = p.frame({ url: /elea\/lanceur\.html/ });
    if (f && await f.locator('#reglages .epr, #appli').count().catch(() => 0)) { await p.waitForTimeout(1200); return f; }
    await p.waitForTimeout(200);
  }
  throw new Error('lanceur non affiché');
}
const appli = p => p.frame({ url: /equations-physique-mobile\/(index|modules\/)/ });
const quitter = async p => { await p.goto(BASE + '/my/'); };
const seg = (f, groupe, v) => f.click('[data-groupe="' + groupe + '"] [data-v="' + v + '"]');
// séance jouée : toutes les questions passées (solution interdite par le professeur)
async function seance(p) {
  let a = appli(p);
  await a.goto(a.url().replace(/(index\.html|modules\/).*$/, '') + 'modules/seance.html');
  await p.waitForTimeout(900);
  a = appli(p);
  await a.click('text=Commencer →');
  for (;;) {
    await p.waitForTimeout(300);
    await a.locator('button:has-text("Passer")').first().click();
    const suite = a.locator('button:has-text("Question suivante →"), button:has-text("Voir mon résultat →")').first();
    const fin = /résultat/.test(await suite.textContent());
    await suite.click();
    if (fin) break;
  }
  await p.waitForTimeout(1500);
  return a;
}
// note envoyée à Éléa pendant la connexion en cours
const note = f => f.evaluate(() => String(parent.API.LMSGetValue('cmi.core.score.raw')));
// note du carnet et suivi des objectifs, lus côté Moodle par le professeur
async function rapport(pp) {
  await pp.goto(BASE + '/mod/scorm/report.php?id=' + CM + '&mode=objectives');
  const cb = pp.locator('#id_objectivescore');
  if (await cb.count() && !(await cb.isChecked())) { await cb.check(); await pp.click('#id_submitbutton'); await pp.waitForLoadState('networkidle'); }
  const h = await pp.locator('table th').allTextContents();
  const l = await pp.locator('table tbody tr', { hasText: 'eleve@' }).first().locator('td').allTextContents();
  const o = {};
  h.forEach((x, i) => { o[x.trim()] = (l[i] || '').trim(); });
  return o;
}

(async () => {
  const b = await chromium.launch();
  console.log('1. professeur');
  const pp = await connecter(b, 'prof');
  let f = await ouvrir(pp);
  verif('panneau à l’ouverture', await f.locator('.epr').count() === 1, (await f.locator('.epr-etat').textContent()).trim());
  await pp.screenshot({ path: OUT + '/r1-panneau.png' });
  await f.click('[aria-controls="epr-aide-seances"]');
  const perte = () => f.locator('#epr-aide-seances .epr-toi').first().textContent();
  verif('aide d’une partie', /2 points sur 20/.test((await perte()).replace(/\s/g, ' ')));
  await seg(f, 'Niveau', '1re');
  await f.click('[aria-controls="epr-MU"]');
  await f.uncheck('[data-cle="p-MU1"]');
  await seg(f, 'Note', 'seances');
  await seg(f, 'Séances', 1);
  await seg(f, 'Qui choisit les compétences', 'impose');
  await seg(f, 'Questions par séance', 3);
  verif('aide à jour après un changement', /3,3 points sur 20/.test((await f.locator('#epr-aide-seances').textContent()).replace(/\s/g, ' ')));
  await seg(f, 'Difficulté', '2');
  await f.uncheck('[data-cle="solution"]');
  await f.uncheck('[data-cle="exemple"]');
  await f.uncheck('[data-cle="fiches"]');
  await f.uncheck('[data-cle="visite"]');
  await f.uncheck('.epr-seule input');
  verif('modifications signalées', /pas encore|Rien n/.test(await f.locator('.epr-etat').textContent()));
  await f.click('text=Essayer comme un élève');
  await pp.waitForTimeout(1500);
  verif('essai : accueil sans fiches', !(await appli(pp).locator('a.som-ligne[href$="fiches.html"]').count()), await appli(pp).locator('.som-ligne').allTextContents().then(l => l.length + ' lignes'));
  await pp.screenshot({ path: OUT + '/r2-essai.png' });
  await f.click('.epr-barre button');
  await f.waitForSelector('.epr');
  verif('retour aux réglages essayés', await f.locator('[data-groupe="Niveau"] [data-v="1re"]').getAttribute('aria-pressed') === 'true' && !(await f.isChecked('[data-cle="solution"]')));
  await f.click('text=Enregistrer pour les élèves');
  await f.waitForSelector('.epr-etat.ok, .epr-etat.ko', { timeout: 40000 });
  verif('enregistrement', await f.locator('.epr-etat.ok').count() === 1, (await f.locator('.epr-etat').textContent()).trim());
  await pp.screenshot({ path: OUT + '/r3-enregistre.png' });
  await quitter(pp);
  f = await ouvrir(pp);
  verif('réouverture : réglages relus', /ce sont ceux des élèves/.test(await f.locator('.epr-etat').textContent()));
  const code = await f.evaluate(() => REG.versCode(ELEA.reglages));
  console.log('      ' + code);

  console.log('2. élève');
  const p = await connecter(b, 'eleve', { width: 390, height: 844 });
  let g = await ouvrir(p), a = appli(p);
  verif('application directement, sans panneau ni barre', !(await g.locator('.epr, .epr-barre').count()) && !!a);
  verif('mêmes réglages', await g.evaluate(() => REG.versCode(ELEA.reglages)) === code);
  verif('pas de visite guidée', !(await a.locator('.tu').count()));
  verif('travail demandé affiché', true, (await a.locator('.pm-travail').textContent()).trim());
  verif('fiches absentes', !(await a.locator('a[href*="fiches.html"]:visible').count()));
  await p.screenshot({ path: OUT + '/r4-eleve-accueil.png' });
  verif('écriture refusée à l’élève', !(await g.evaluate(() => REG.enregistrer(REG.defaut('tle')).then(r => r.ok))));
  a = await seance(p);
  await p.screenshot({ path: OUT + '/r5-eleve-fin.png' });
  verif('séance de 3 questions', /\/\s*3|3 questions/.test(await a.locator('body').textContent()));
  let r = await rapport(pp);
  console.log('      ', Object.entries(r).filter(x => /^(C|T)\d|Score|Grade/i.test(x[0])).map(x => x.join(' = ')).join(' ; '));
  verif('1 séance sur 2 : pas de note', await note(g) === '');
  a = await seance(p);
  verif('2 séances : note envoyée', await note(g) === '0', await note(g));
  // une séance réussie ajoutée au suivi : la note est la moyenne des 2 meilleures
  await g.evaluate(c => { const s = JSON.parse(ELEA.stockage.getItem(c + 'suivi')); const x = s.notes[s.notes.length - 1].slice(); x[0] += 5000; x[2] = 16; s.notes.push(x); s.r.AD1 = [[Date.now(), 1], [Date.now(), 1]]; ELEA.stockage.setItem(c + 'suivi', JSON.stringify(s)); }, CLE);
  await p.waitForTimeout(1500);
  verif('moyenne des 2 meilleures séances', await note(g) === '8', await note(g));
  const suivi = await g.evaluate(c => ELEA.stockage.getItem(c + 'suivi'), CLE);
  await quitter(p);

  console.log('3. réglages changés après le travail de l’élève');
  f = await ouvrir(pp);
  await seg(f, 'Note', 'comp');
  await f.click('[aria-controls="epr-MU"]');
  await f.check('[data-cle="p-MU"]');              // famille en partie cochée : tout, puis rien
  await f.uncheck('[data-cle="p-MU"]');
  await f.click('text=Enregistrer pour les élèves');
  await f.waitForSelector('.epr-etat.ok, .epr-etat.ko', { timeout: 40000 });
  verif('enregistrement', await f.locator('.epr-etat.ok').count() === 1);
  g = await ouvrir(p);
  await p.waitForTimeout(1000);
  verif('progression gardée', await g.evaluate(c => JSON.parse(ELEA.stockage.getItem(c + 'suivi')).notes.length, CLE) === JSON.parse(suivi).notes.length);
  r = await rapport(pp);
  console.log('      ', Object.entries(r).filter(x => /^(C|T)\d|Score|Grade/i.test(x[0])).map(x => x.join(' = ')).join(' ; '));
  verif('taille gardée par Éléa', true, await g.evaluate(() => parent.API.LMSGetValue('cmi.suspend_data').length + ' caractères'));
  await quitter(p);

  console.log('4. Éléa ne donne pas la page de l’activité : derniers réglages connus');
  await p.route('**/mod/scorm/view.php?preventskip*', x => x.abort());
  g = await ouvrir(p);
  verif('réglages gardés', await g.evaluate(() => ELEA.reglages.nb === 3 && ELEA.reglages.comps.indexOf('MU2') < 0 && ELEA.reglages.classe === '1re'), await g.evaluate(() => REG.versCode(ELEA.reglages)));
  console.log('erreurs console :', err.filter(x => !/ERR_FAILED|unload is not allowed/.test(x)));
  console.log(ko ? ko + ' KO' : 'tout est passé');
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
