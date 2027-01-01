/* ============================================================
   Parcours de travail : moteur commun à tous les chapitres
   (forme choisie : trois façons de travailler sur les mêmes données et le même suivi)
     Feuille de route   toutes les compétences, par paliers
     Guide-moi          quelques questions, puis une séance adaptée au temps disponible
     Mon programme      trier, composer son programme, le faire vérifier, le suivre

   Un chapitre = une page (spe-14.html) + un fichier de données (donnees/spe-14.js)
   qui appelle PARCOURS.lancer({ titre, chapitre, numero, cle, exercices, competences, test }).
   Mode d'emploi : parcours/LISEZMOI.md

   Fréquences au bac : lues dans window.COMPETENCES et window.SUJETS_BAC (fichier competences.js du niveau ;
   en STI2D : window.COMPETENCES_STI2D et window.SUJETS_STI2D).
   Elles ne sont jamais affichées d'emblée : un clic par compétence.

   Suivi (localStorage) :
     <cle>        = { v: 1, e: { <compétence>: [état, date en ms] } }   état : 1 à travailler, 2 presque, 3 acquis
     <cle>-ecran  = { g, a } : où en sont le guide et l'atelier
   ============================================================ */
window.PARCOURS = (function () {
'use strict';

const PALIERS = [
  { nom: 'Indispensable : à savoir', court: 'Indispensable, à savoir', desc: 'Définitions et formules, à connaître par cœur. Tout le reste s\'appuie dessus.' },
  { nom: 'Indispensable : à savoir faire', court: 'Indispensable, à savoir faire', desc: 'Les gestes de base, à réussir sans aide et sans hésiter.' },
  { nom: 'Réussir au bac', court: 'Réussir au bac', desc: 'Ce que demandent les sujets, une fois les indispensables acquis.' },
  { nom: 'Aller plus loin', court: 'Aller plus loin', desc: 'Pour viser l\'excellence : situations nouvelles et sujets longs.' }
];
const CATS = ['Indispensable', 'Bac', 'Plus loin'];           // catégories du tri
const cat = c => Math.max(0, c.palier - 1);                    // les deux premiers paliers sont « Indispensable »
const ETATS = ['Pas encore évalué', 'À travailler', 'Presque', 'Acquis'];
const BUTS = [['Assurer les bases', 'Seulement les indispensables', 1], ['Préparer un contrôle ou le bac', 'Les indispensables, puis ce que demandent les sujets', 2], ['Aller le plus loin possible', 'Jusqu\'aux situations nouvelles et aux sujets longs', 3]];

/* ---------- Aides d'écriture pour les fichiers de données ---------- */
const n = s => `<span class="nw">${s}</span>`;                                          // ne se coupe pas
const l = (...t) => `<span class="lig">${t.map(x => `<span class="calc">${x}</span>`).join('')}</span>`;   // un calcul par ligne
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;      // fraction
const nuc = (A, Z, X) => `<span class="nuc"><span class="az"><span>${A}</span><span>${Z}</span></span>${X}</span>`;   // noyau : A au-dessus de Z
const vec = s => `<span class="vec-nom">${s}</span>`;                                   // nom d'un vecteur, avec sa flèche
const rac = x => `<span class="racine"><span class="racine-signe"><span class="racine-lu">√</span><svg viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,62 L2.6,55 L5.6,99 L10,0" vector-effect="non-scaling-stroke"/></svg></span><span class="racine-sous">${x}</span></span>`;   // racine carrée, barre reliée au signe

function lancer(CH) {
const EX = CH.exercices;
const HORS = !CH.numero;         // numero 0 : compétences sans chapitre à elles (page transversale), quelques phrases changent
// compétences et sujets du niveau : la page ne charge que le competences.js de son niveau (TSpé ou STI2D)
const chapBac = (window.COMPETENCES || window.COMPETENCES_STI2D || []).find(c => c.n === CH.numero);
const COMP = regler(CH.competences);
const C = id => COMP.find(c => c.id === id);
const $ = s => document.querySelector(s);

/* ---------- Réglages de l'enseignant (docs/competences-tspe/reglages.js, enregistré par la page de modification) ----------
   compétence retirée : absente du parcours ; énoncé ou exercices changés : repris ; compétence ajoutée : affichée */
function regler(liste) {
  if (!chapBac) return liste;
  const regl = (window.REGLAGES && window.REGLAGES.competences) || {};
  // numéros de la feuille (« 7 », « A ») → noms courts : par le repère ou la place dans la liste, sinon par le titre
  const simple = t => t.replace(/<[^>]+>|^exercice \d+[^:]*:/gi, '').replace(/[\s\u00a0’']+/g, ' ').trim().toLowerCase();
  const numeros = t => t.map(num => {
    const f = (chapBac.feuille || []).find(x => String(x.n) === String(num));
    const e = EX.find((x, i) => (x[3] ? (x[3].match(/\d+/) || [])[0] : String(i + 1)) === String(num)) || (f && EX.find(x => simple(x[1]) === simple(f.titre)));
    return e ? e[0] : null;
  }).filter(Boolean);
  const t = liste.filter(c => !c.ref || c.force || chapBac.competences.some(k => k.id === c.ref));
  t.forEach(c => {
    const m = regl[c.ref];
    if (!m || t.filter(x => x.ref === c.ref).length > 1) return;       // une compétence découpée en deux garde ses textes
    if (m.texte) c.nom = m.texte;
    if (m.exercices) c.ex = numeros(m.exercices);
  });
  chapBac.competences.filter(k => k.ajout).forEach(k => t.push({ id: 'ajout-' + k.id, ref: k.id, palier: k.niveau - 1, min: 20, nom: k.texte, ex: numeros(k.exercices), av: [] }));
  t.forEach(c => { c.av = c.av.filter(id => t.some(x => x.id === id)); });
  return t;
}

/* ---------- Exercices : numéro = place dans la liste ---------- */
// énoncé et correction en PDF (5e élément facultatif d'un exercice) : { enonce: 'feuilles/….pdf', correction: 'feuilles/….pdf' }
const liensPdf = f => !f ? '' : [['enonce', 'Énoncé (PDF)'], ['correction', 'Correction (PDF)']].filter(x => f[x[0]]).map(x => `<a class="pdf" href="${f[x[0]]}" target="_blank" rel="noopener">${x[1]}</a>`).join('');
function exercice(nom) {
  const i = EX.findIndex(e => e[0] === nom);
  if (i < 0) { console.warn('Exercice inconnu :', nom); return { nom: 'Exercice ?', titre: '', pdf: '' }; }
  return { nom: EX[i][3] || 'Exercice ' + (i + 1), titre: EX[i][2] || EX[i][1].split(' – ').pop(), pdf: liensPdf(EX[i][4]) };
}
const minus = t => t[0].toLowerCase() + t.slice(1);
const refEx = r => { const [nom, qu] = r.split(':'), x = exercice(nom); return { txt: x.nom + (qu ? ', ' + qu : ''), titre: x.titre, pdf: x.pdf }; };
const listeEx = c => !c.ex.length ? `<li>${HORS ? 'Pas d\'exercice papier' : 'Pas d\'exercice sur la feuille'} : ${c.app ? 'fais la question ci-dessous, puis la page du site' : 'fais la question ci-dessous'}.</li>` : c.ex.map(refEx).map(x => `<li>${x.txt} <small>(${x.titre})</small>${x.pdf}</li>`).join('');
const courtEx = c => c.ex.map((x, i) => i ? minus(refEx(x).txt) : refEx(x).txt).join(' ; ');
const texteEx = t => t.replace(/\{([a-z0-9-]+)\}/g, (_, nom) => minus(exercice(nom).nom));

/* ---------- Fréquences au bac ---------- */
const donneeBac = c => c.ref && chapBac ? chapBac.competences.find(k => k.id === c.ref) : null;

/* ---------- Palier de chaque compétence ----------
   Il suit le niveau validé dans competences.js (1, 2, 3, 4 : du premier au dernier palier).
   Ce qu'il faut savoir avant une compétence monte au moins à son palier (loi des mailles avant l'équation différentielle).
   Le palier du fichier de données sert aux compétences sans ref, ou avec force: true. */
const ecrit = new Map(COMP.map(c => [c.id, c.palier]));       // palier pour lequel l'explication pq a été écrite
COMP.forEach(c => { const k = donneeBac(c); if (k && !c.force) c.palier = k.niveau - 1; });
for (let bouge = true; bouge;) {
  bouge = false;
  COMP.forEach(c => c.av.map(C).forEach(v => { if (v && !v.force && v.palier > c.palier) { v.palier = c.palier; bouge = true; } }));
}
// niveau modifié depuis l'écriture : explication générale, juste quel que soit le chapitre
const POURQUOI = ['C\'est à connaître par cœur : le reste du chapitre s\'appuie dessus.', 'C\'est un geste de base : d\'autres questions s\'appuient dessus.', 'Les sujets le demandent, une fois les indispensables acquis.', 'C\'est rare dans les sujets : à garder pour la fin.'];
COMP.forEach(c => { if (!c.pq || cat({ palier: ecrit.get(c.id) }) !== cat(c)) { console.info('Palier modifié, explication à réécrire :', c.id); c.pq = POURQUOI[c.palier]; } });
// questions du guide, rangées par palier (au moins une par palier, si possible)
const TEST = PALIERS.map((_, i) => { const t = CH.test.filter(id => C(id) && C(id).palier === i); return t.length ? t : COMP.filter(c => c.palier === i && c.q).slice(0, 1).map(c => c.id); });
/* Fréquence en 4 pastilles : part des sujets où la compétence apparaît, parmi ceux où elle pouvait tomber.
   1 pastille en dessous du premier seuil, 4 au-dessus du dernier ; aucune si elle n'est jamais tombée. */
const FREQ = [0.05, 0.10, 0.20], FREQ_MOTS = ['jamais', 'rarement', 'parfois', 'souvent', 'très souvent'];
const ANNEES = [...new Set((window.SUJETS_BAC || window.SUJETS_STI2D || []).map(s => s.annee))].sort();      // années des sujets comptés
// [2021, 2024, 2025, 2026] → « de 2021 et de 2024 à 2026 »
const periodes = t => t.reduce((g, a) => { const d = g[g.length - 1]; if (d && a === d[1] + 1) d[1] = a; else g.push([a, a]); return g; }, []).map(g => g[0] === g[1] ? 'de ' + g[0] : `de ${g[0]} à ${g[1]}`).join(', ').replace(/, ([^,]*)$/, ' et $1');
const FV = new Set();                                         // fréquences affichées (cachées de nouveau à la prochaine ouverture)
function freq(c) {
  const k = donneeBac(c);
  if (!k || k.nb == null) return '';                          // compétence ajoutée à la main : pas comptée dans les sujets
  if (!FV.has(c.id)) return `<button type="button" class="fq" data-a="freq" data-id="${c.id}">Voir la fréquence au bac</button>`;
  const f = k.nb / k.sur, p = k.nb ? 1 + FREQ.filter(x => f >= x).length : 0;      // nombre de pastilles colorées
  return `<p class="freq" role="status"><span class="past" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= p ? 'p' : ''}"></i>`).join('')}</span>Au bac : <b>${FREQ_MOTS[p]}</b> <span class="nw">(sujets ${periodes(k.annees || ANNEES)})</span>${c.refAvec ? ` <span class="avec">${c.refAvec[0].toUpperCase() + c.refAvec.slice(1)}.</span>` : ''}</p>`;
}

/* ---------- Suivi de l'élève, commun aux trois modes ---------- */
const lire = cle => { try { const v = JSON.parse(localStorage.getItem(cle)); return v && typeof v === 'object' ? v : {}; } catch (_) { return {}; } };
const ecrire = (cle, v) => { try { localStorage.setItem(cle, JSON.stringify(v)); } catch (_) { /* navigateur sans stockage */ } };
const ecranVierge = () => ({ g: { pas: 'but' }, a: { pas: 0, sorte: 'nom', cartes: [], tri: {}, vu: false, tps: 60, prog: [], avis: false } });
let E = {}, S = ecranVierge(), effacer = false;
const connus = t => Array.isArray(t) ? t.filter((id, i) => C(id) && t.indexOf(id) === i) : [];
/* Lecture prudente : une compétence retirée des données est ignorée */
(function charger() {
  const e = lire(CH.cle).e || {}, s = lire(CH.cle + '-ecran');
  COMP.forEach(c => { const x = e[c.id]; if (Array.isArray(x) && [1, 2, 3].includes(x[0])) E[c.id] = [x[0], +x[1] || 0]; });
  Object.assign(S.a, s.a); S.a.prog = connus(S.a.prog); S.a.cartes = connus(S.a.cartes);
  if (!S.a.tri || typeof S.a.tri !== 'object') S.a.tri = {};
  if (s.g) S.g = s.g;
  const g = S.g;
  if (!['but', 'temps', 'test', 'seance'].includes(g.pas) || (g.pas !== 'but' && !BUTS[g.but]) ||
      (g.pas === 'test' && !(connus(g.file).length === (g.file || []).length && C(g.file[g.i]))) ||
      (g.pas === 'seance' && !(g.raisons && connus(g.seance).length === (g.seance || []).length))) S.g = { pas: 'but' };
  if (S.a.pas === 2 && !S.a.prog.length) S.a.pas = 1;
})();
const garder = () => { ecrire(CH.cle, { v: 1, e: E }); ecrire(CH.cle + '-ecran', S); };
const etat = c => E[c.id] ? E[c.id][0] : 0;
const noter = (id, v) => { E[id] = [v, Date.now()]; };

const acquis = c => etat(c) === 3;
const duree = c => etat(c) === 2 ? Math.max(5, Math.round(c.min / 10) * 5) : c.min;     // « presque » : deux fois moins de temps
const total = t => t.reduce((s, c) => s + duree(c), 0);
const hm = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, '0') : '');
const melanger = t => { t = t.slice(); for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
/* Ordre de priorité : palier, puis ordre du fichier de données */
const parPriorite = t => [...t].sort((a, b) => a.palier - b.palier || COMP.indexOf(a) - COMP.indexOf(b));
const priorite = () => parPriorite(COMP.filter(c => !acquis(c)))[0];

/* ---------- Morceaux communs ---------- */
const point = c => { const e = etat(c); return `<span class="pt e${e}" role="img" aria-label="${ETATS[e]}">${['', '', '~', '✓'][e]}</span>`; };
const etats = c => `<div class="etats" role="group" aria-label="Où en es-tu ?">${[1, 2, 3].map(i => `<button type="button" class="v${i}" data-a="etat" data-id="${c.id}" data-v="${i}" aria-pressed="${etat(c) === i}">${ETATS[i]}</button>`).join('')}</div>`;
// site (facultatif) : cours et exercices dans une application, quand il n'y a rien sur papier ; remplace le cadre « Sur papier »
const blocSite = s => `<div class="papier"><h4>Sur le site : ${s.titre}</h4><ol>${s.pages.map(p => `<li><a href="../${s.dossier}/modules/${p[0]}.html" target="_blank" rel="noopener">${p[1]}</a>${p[2] ? ` <small>(${p[2]})</small>` : ''}</li>`).join('')}</ol></div>`;
const detail = c => `<div class="det">
  ${c.site ? blocSite(c.site) : `<div class="papier"><h4>Sur papier</h4><ol>${c.cours ? `<li>Cours : ${c.cours}</li>` : ''}${listeEx(c)}</ol></div>`}
  ${c.q ? `<div class="verif"><h4>Vérifie-toi sans le cours</h4><p>${texteEx(c.q)}</p><details data-cle="r-${c.id}"><summary>Voir la réponse</summary><div class="rep">${texteEx(c.r)}</div></details></div>` : ''}
  ${c.app ? `<p class="compl">${c.ex.length ? 'En complément, si tu bloques' : 'Pour t\'entraîner'} : <a href="../${c.app[0]}/modules/${c.app[1]}.html" target="_blank" rel="noopener">${c.app[2]}</a></p>` : ''}
  ${freq(c)}
  ${etats(c)}</div>`;
/* Liste d'étapes numérotées (séance du guide et programme de l'élève) */
function etapes(ids, pourquoi) {
  const cs = ids.map(C), i0 = cs.findIndex(c => !acquis(c));
  return cs.map((c, i) => `<details class="etape ${acquis(c) ? 'ok' : ''}" data-cle="et-${c.id}" ${i === i0 ? 'open' : ''}><summary><span class="num">${acquis(c) ? '✓' : i + 1}</span><span class="nom">${c.nom}${pourquoi ? `<small>${pourquoi(c)}</small>` : ''}</span><span class="dur">${hm(duree(c))}</span></summary>${detail(c)}</details>`).join('');
}

/* ---------- Accueil ---------- */
function accueil() {
  return `<div class="tete"><div><p class="sur">${CH.chapitre}</p><h1 tabindex="-1">Parcours : ${CH.titre[0].toLowerCase() + CH.titre.slice(1)}</h1>
    <p class="lead">Monte les marches dans l'ordre. Les deux premières sont indispensables : ne les saute pas.</p></div>
    <div class="marches">${PALIERS.map((p, i) => { const t = COMP.filter(c => c.palier === i), k = t.filter(acquis).length;
      return !t.length ? '' : `<div class="marche"><i style="height:${t.length ? 100 * k / t.length : 0}%"></i><b>${p.court}</b><span>${k} / ${t.length}</span></div>`; }).join('')}</div></div>
    <h2>Comment veux-tu travailler ?</h2>
    <div class="modes">
      <button type="button" data-a="mode" data-v="route"><b>Feuille de route</b><span>Tu vois toutes les compétences${HORS ? '' : ' du chapitre'}, de la plus urgente à la plus difficile. Tu choisis et tu coches.</span><em>Voir la liste</em></button>
      <button type="button" data-a="mode" data-v="guide"><b>Guide-moi</b><span>Quelques questions pour savoir où tu en es, puis une séance prête, adaptée à ton temps.</span><em>Commencer</em></button>
      <button type="button" data-a="mode" data-v="programme"><b>Mon programme</b><span>Apprends à repérer l'indispensable, puis construis ton programme et fais-le vérifier.</span><em>Construire</em></button>
    </div>
    <p class="vue-s" style="margin:20px 0 0">Tu peux changer de façon de travailler à tout moment : ce que tu as coché te suit.</p>
    ${Object.keys(E).length || S.a.prog.length || S.g.pas !== 'but' ? `<div class="actions">${effacer ? '<button type="button" class="bp" data-a="zero">Oui, tout effacer</button><button type="button" class="bs" data-a="nonzero">Garder mon suivi</button>' : '<button type="button" class="bs" data-a="demzero">Effacer mon suivi</button>'}</div>` : ''}`;
}

/* Feuille d'exercices et correction en PDF, quand le chapitre en a (champs pdf et pdfCorrection de docs/competences-…/competences.js) */
const pdfs = () => chapBac && chapBac.pdf ? `<p class="feuille-pdf"><a href="../${chapBac.pdf}" download>Télécharger les exercices (PDF)</a> <a href="../${chapBac.pdfCorrection}" download>Télécharger la correction (PDF)</a></p>` : '';

/* ---------- Mode 1 : feuille de route ---------- */
function route() {
  const pr = priorite();
  return `<h1 class="vue-t" tabindex="-1">Feuille de route</h1><p class="vue-s">Ouvre une compétence pour savoir quoi travailler sur papier, puis vérifie-toi et dis où tu en es.</p>
  ${pdfs()}
  ${pr ? `<div class="cle"><b>Ta priorité maintenant :</b> ${pr.nom} (${hm(duree(pr))}).</div>` : '<div class="cle"><b>Tout est acquis.</b> Refais un sujet de bac complet dans une semaine pour vérifier que ça tient.</div>'}
  ${PALIERS.map((p, i) => { const t = parPriorite(COMP.filter(c => c.palier === i));
    return !t.length ? '' : `<section class="palier"><header><h3>${p.nom}</h3><span>${t.filter(acquis).length} / ${t.length}</span><p>${p.desc}</p></header>
    ${t.map(c => `<details class="c" data-cle="c-${c.id}"><summary>${point(c)}<span class="nom">${c.nom}${c === pr ? ' <span class="prio">Priorité</span>' : ''}</span><span class="dur">${hm(duree(c))}</span></summary>${detail(c)}</details>`).join('')}</section>`; }).join('')}`;
}

/* ---------- Mode 2 : guide ---------- */
function guide() {
  const g = S.g;
  if (g.pas === 'but') return `<h1 class="vue-t" tabindex="-1">Qu'est-ce que tu veux faire aujourd'hui ?</h1><div class="choix">${BUTS.map((b, i) => `<button type="button" data-a="but" data-v="${i}"><b>${b[0]}</b><span>${b[1]}</span></button>`).join('')}</div>`;
  if (g.pas === 'temps') return `<h1 class="vue-t" tabindex="-1">Combien de temps as-tu ?</h1><div class="choix">${[20, 40, 60, 90].map(t => `<button type="button" data-a="temps" data-v="${t}"><b>${hm(t)}</b></button>`).join('')}</div><div class="actions"><button type="button" class="bs" data-a="gretour">Revenir</button></div>`;
  if (g.pas === 'test') {
    const c = C(g.file[g.i]);
    return `<h1 class="vue-t" tabindex="-1">Où en es-tu ?</h1><p class="vue-s">Réponds sur une feuille, sans le cours. Sois honnête : ça ne compte pas, ça sert à choisir ta séance.</p>
    <section class="carte"><p class="sur">Question ${g.i + 1}, ${PALIERS[c.palier].court.toLowerCase()}</p><p class="q">${texteEx(c.q)}</p>
    ${g.vu ? `<div class="papier">${texteEx(c.r)}</div><div class="actions"><button type="button" class="bp" data-a="rep" data-v="3">J'avais tout juste</button><button type="button" class="bs" data-a="rep" data-v="2">Presque</button><button type="button" class="bs" data-a="rep" data-v="1">Je ne savais pas</button></div>`
      : '<div class="actions"><button type="button" class="bp" data-a="voir">Voir la réponse</button><button type="button" class="bs" data-a="rep" data-v="1">Je ne sais pas</button></div>'}</section>`;
  }
  const s = g.seance.map(C), fini = s.every(acquis), restent = COMP.some(c => c.palier <= BUTS[g.but][2] && !acquis(c));
  return `<h1 class="vue-t" tabindex="-1">${s.length ? 'Ta séance de ' + hm(g.temps) : 'Tout est acquis pour cet objectif'}</h1>
  <p class="vue-s">${s.length ? g.bilan : 'Choisis un objectif plus élevé, ou refais un sujet complet dans une semaine pour vérifier que ça tient.'}</p>${s.length ? pdfs() : ''}${etapes(g.seance, c => g.raisons[c.id] || '')}
  ${fini && s.length ? '<div class="cle"><b>Séance terminée.</b> Fais une pause, puis demande la suivante.</div>' : ''}
  <div class="actions">${fini && restent ? '<button type="button" class="bp" data-a="suite">Préparer la séance suivante</button>' : ''}<button type="button" class="bs" data-a="grefaire">Changer d'objectif ou de durée</button></div>`;
}
/* Compose la séance : le premier palier non réussi au test (les sujets de bac jamais faits restent proposés),
   et tout ce qui a été raté plus bas, dans la limite du temps */
function composer() {
  const g = S.g, max = BUTS[g.but][2];
  let depart = 0;
  while (depart < max && TEST[depart].every(id => acquis(C(id)))) depart++;
  let cand = parPriorite(COMP.filter(c => c.palier <= max && !acquis(c) && (c.palier >= Math.min(depart, 2) || etat(c))));
  // plus rien à ce niveau : on revient aux compétences plus simples jamais évaluées
  if (!cand.length) cand = parPriorite(COMP.filter(c => c.palier <= max && !acquis(c)));
  // les compétences ratées au test passent en tête de leur palier
  cand.sort((a, b) => a.palier - b.palier || (etat(b) > 0) - (etat(a) > 0));
  // mais jamais avant ce qu'il faut savoir pour les travailler
  const ordre = [], poser = c => { if (ordre.includes(c)) return; c.av.map(C).filter(x => cand.includes(x)).forEach(poser); ordre.push(c); };
  cand.forEach(poser);
  let reste = g.temps, trop = null; const pris = [];
  // une étape trop longue arrête la séance : ensuite, seulement ce qui tient dans le même palier sans dépendre d'elle
  for (const c of ordre) {
    if (pris.length && duree(c) > reste) { trop = trop || c; continue; }
    if (trop && (c.palier !== trop.palier || c.av.some(v => cand.includes(C(v)) && !pris.includes(C(v))))) continue;
    pris.push(c); reste -= duree(c);
  }
  // s'il reste au moins la moitié du temps de l'étape trop longue, l'élève peut la commencer
  if (trop && reste * 2 >= duree(trop)) pris.push(trop);
  g.seance = pris.map(c => c.id); g.raisons = {};
  for (const c of pris) {
    const sert = COMP.find(x => x.av.includes(c.id) && x.palier <= max && !acquis(x));
    g.raisons[c.id] = (etat(c) === 1 ? 'Tu ne savais pas encore' : etat(c) === 2 ? 'Tu y es presque' : PALIERS[c.palier].court) + (sert ? `. Il le faut pour : ${sert.nom.replace(/^./, m => m.toLowerCase())}.` : '.');
  }
  g.bilan = depart === 0 ? HORS ? 'On commence par ce qu\'il faut connaître par cœur, puis les gestes demandés dans beaucoup de sujets.' : 'On commence par les définitions et les formules : tout le chapitre s\'appuie dessus.'
    : depart === 1 ? (HORS ? 'Tu connais ce qui est à savoir par cœur.' : 'Tu connais les formules testées.') + ' On passe aux gestes de base, à savoir faire sans aide.'
    : (depart === 2 ? `Les questions sur les indispensables sont réussies : on passe à « ${PALIERS[2].nom} ».` : `Les questions du bac sont réussies : on termine « ${PALIERS[2].nom} », puis on va plus loin.`) + ' Les autres indispensables restent à vérifier dans la feuille de route.';
  if (total(pris) > g.temps) g.bilan += pris.length > 1 ? ` La dernière étape ne tiendra pas en entier : commence-la, tu la finiras la prochaine fois.`
    : ` Cette étape dure plus que ton temps (${hm(total(pris))}) : fais-la en deux fois.`;
  g.pas = 'seance';
}

/* ---------- Mode 3 : atelier « Mon programme » ---------- */
/* Tire 7 cartes : 3 indispensables, 2 bac, 2 plus loin */
function tirer() {
  const a = S.a;
  a.cartes = melanger([3, 2, 2].flatMap((nb, k) => melanger(COMP.filter(c => cat(c) === k)).slice(0, nb))).map(c => c.id);
  a.tri = {}; a.vu = false;
}
function programme() {
  const a = S.a, fil = `<div class="fil" role="group" aria-label="Étapes">${['Trier', 'Composer', 'Suivre'].map((t, i) => `<button type="button" class="puce" data-a="apas" data-v="${i}" aria-pressed="${a.pas === i}" ${i === 2 && !a.prog.length ? 'disabled style="opacity:.4"' : ''}>${t}</button>`).join('')}</div>`;
  if (a.pas === 0) {
    if (!a.cartes.length) tirer();
    const cs = a.cartes.map(C), faits = cs.filter(c => a.tri[c.id] != null).length, bons = cs.filter(c => a.tri[c.id] === cat(c)).length;
    return `<h1 class="vue-t" tabindex="-1">Qu'est-ce qui est indispensable ?</h1><p class="vue-s">Range chaque carte. Tu verras ensuite où ton avis diffère de celui du professeur, et pourquoi.</p>${fil}
    <details class="aide" data-cle="aide"><summary>Trois questions pour décider</summary><ul><li>Est-ce une définition ou une formule du cours ? Alors c'est indispensable.</li><li>Est-ce que d'autres questions s'appuient dessus ? Alors c'est indispensable.</li><li>Est-ce que les sujets de bac le demandent souvent ? Essaie de deviner avant d'afficher la fréquence. Sinon, cela peut attendre.</li></ul></details>
    <div class="etats" role="group" aria-label="Que veux-tu trier ?"><span>Je trie</span>${[['nom', 'des compétences'], ['q', 'des questions']].map(s => `<button type="button" data-a="sorte" data-v="${s[0]}" aria-pressed="${a.sorte === s[0]}">${s[1]}</button>`).join('')}</div>
    ${a.vu ? `<div class="cle" style="margin-top:18px"><b>${bons} sur ${cs.length} comme le professeur.</b> ${bons === cs.length ? 'Tu sais repérer l\'indispensable : compose ton programme.' : 'Lis les explications, puis recommence avec d\'autres cartes ou compose ton programme.'}</div>` : ''}
    ${cs.map(c => { const ok = a.tri[c.id] === cat(c);
      return `<div class="tri"><div>${a.sorte === 'q' && c.q ? texteEx(c.q) : c.nom}${c.ex.length ? `<small>${courtEx(c)}</small>` : ''}${freq(c)}</div><div class="etats" role="group" aria-label="Classer">${CATS.map((k, i) => `<button type="button" data-a="tri" data-id="${c.id}" data-v="${i}" aria-pressed="${a.tri[c.id] === i}" ${a.vu ? 'disabled' : ''}>${k}</button>`).join('')}</div>
      ${a.vu ? `<div class="diag ${ok ? 'ok' : ''}">${ok ? '✓ Oui. ' : `<b>Plutôt « ${CATS[cat(c)]} ».</b> `}${c.pq}</div>` : ''}</div>`; }).join('')}
    <div class="actions">${a.vu ? '<button type="button" class="bp" data-a="apas" data-v="1">Composer mon programme</button><button type="button" class="bs" data-a="retrier">Trier d\'autres cartes</button>' : `<button type="button" class="bp" data-a="comparer" ${faits < cs.length ? 'disabled' : ''}>Comparer (${faits} / ${cs.length})</button>`}</div>`;
  }
  const cs = a.prog.map(C), t = total(cs);
  if (a.pas === 1) {
    // liste mélangée par ordre alphabétique : l'ordre ne doit pas donner la réponse
    const dispo = COMP.filter(c => !acquis(c) && !a.prog.includes(c.id)).sort((x, y) => x.nom.localeCompare(y.nom, 'fr'));
    return `<h1 class="vue-t" tabindex="-1">Compose ton programme</h1><p class="vue-s">Choisis ce que tu vas travailler et dans quel ordre. Les paliers ne sont pas indiqués : c'est à toi de juger.</p>${fil}
    <div class="etats" role="group" aria-label="Temps disponible" style="margin-bottom:18px"><span>J'ai</span>${[30, 60, 90, 120].map(m => `<button type="button" data-a="atps" data-v="${m}" aria-pressed="${a.tps === m}">${hm(m)}</button>`).join('')}</div>
    <div class="deux"><section><h3>Mon programme : ${hm(t)} sur ${hm(a.tps)}</h3><div class="barre ${t > a.tps ? 'trop' : ''}"><i style="width:${Math.min(100, 100 * t / a.tps)}%"></i></div>
      ${cs.length ? `<ol class="mien">${cs.map((c, i) => `<li><span>${c.nom}</span><button type="button" data-a="haut" data-v="${i}" ${i ? '' : 'disabled'} aria-label="Monter">↑</button><button type="button" data-a="bas" data-v="${i}" ${i < cs.length - 1 ? '' : 'disabled'} aria-label="Descendre">↓</button><button type="button" data-a="oter" data-v="${i}" aria-label="Retirer">✕</button></li>`).join('')}</ol>` : '<p class="vide">Touche une compétence de la liste pour l\'ajouter ici.</p>'}
      ${a.avis && cs.length ? conseils(cs, t) : ''}
      <div class="actions"><button type="button" class="${a.avis ? 'bs' : 'bp'}" data-a="avis" ${cs.length ? '' : 'disabled'}>Faire vérifier</button>${a.avis && cs.length ? '<button type="button" class="bp" data-a="apas" data-v="2">Suivre ce programme</button>' : ''}</div></section>
    <section><h3>${HORS ? 'Compétences à choisir' : 'Compétences du chapitre'}</h3><div class="dispo">${dispo.map(c => `<button type="button" data-a="mettre" data-id="${c.id}"><span>${c.nom}</span><span class="dur">${hm(duree(c))}</span></button>`).join('')}</div></section></div>`;
  }
  return `<h1 class="vue-t" tabindex="-1">Ton programme</h1><p class="vue-s">${cs.every(acquis) ? 'Programme terminé. Compose le suivant.' : `${hm(total(cs.filter(c => !acquis(c))))} de travail, dans l'ordre que tu as choisi.`}</p>${fil}${pdfs()}${etapes(a.prog)}
  ${cs.every(acquis) ? '<div class="actions"><button type="button" class="bp" data-a="nouveau">Composer un nouveau programme</button></div>' : ''}`;
}
/* Avis sur le programme : priorités oubliées, ordre, durée */
function conseils(cs, t) {
  const out = [], ids = cs.map(c => c.id), tps = S.a.tps, pas = t2 => t2.filter(c => !acquis(c) && !ids.includes(c.id));
  const nommer = o => `${o.slice(0, 3).map(c => `« ${c.nom} »`).join(', ')}${o.length > 3 ? ` et ${o.length - 3} autre${o.length > 4 ? 's' : ''}` : ''}`;
  const oublis = parPriorite(pas(COMP.filter(c => c.palier < 2)));
  if (cs.some(c => c.palier >= 2) && oublis.length) out.push(`Tu as choisi des compétences qui viennent après l'indispensable, mais il manque encore : ${nommer(oublis)}. Coche « Acquis » dans la feuille de route si tu les maîtrises déjà, sinon commence par elles.`);
  else {
    // programme fait d'indispensables : ce dont ces compétences ont besoin et qui n'y est pas
    const besoin = pas([...new Set(cs.flatMap(c => c.av.map(C)))]);
    if (besoin.length) out.push(`Il manque ce qu'il faut savoir avant : ${nommer(besoin)}. Ajoute-le, ou coche « Acquis » dans la feuille de route si tu le maîtrises déjà.`);
  }
  cs.forEach((c, i) => c.av.forEach(v => { if (ids.indexOf(v) > i && !acquis(C(v))) out.push(`Place « ${C(v).nom} » avant « ${c.nom} » : tu en as besoin.`); }));
  if (t > tps) out.push(`Ton programme est trop long de ${hm(t - tps)}. Retire ce qui est le moins urgent, ou garde-le pour une autre séance.`);
  return `<ul class="conseils" role="status">${out.length ? out.map(x => `<li>${x}</li>`).join('') : `<li class="ok">✓ Bon programme : l'indispensable d'abord, dans un ordre qui tient.${t < tps - 15 ? ` Il te reste ${hm(tps - t)} : tu peux ajouter une compétence.` : ''}</li>`}</ul>`;
}

/* ---------- Affichage et actions ---------- */
const VUES = { accueil, route, guide, programme };
const MODES = [['accueil', 'Accueil'], ['route', 'Feuille de route'], ['guide', 'Guide-moi'], ['programme', 'Mon programme']];
const demande = () => { const m = location.hash.slice(1); return MODES.some(x => x[0] === m) ? m : 'accueil'; };
let mode = demande();
/* haut : vrai pour un nouvel écran (remonte en haut) ; sinon la page garde sa place et ses lignes ouvertes */
function dessiner(haut) {
  const ouverts = [...document.querySelectorAll('[data-cle][open]')].map(d => d.dataset.cle);
  const act = document.activeElement, cible = act && act.dataset.a ? ['a', 'id', 'v'].filter(k => act.dataset[k] != null).map(k => `[data-${k}="${act.dataset[k]}"]`).join('') : '';
  $('#modes').innerHTML = `<a href="../../index.html" aria-label="Toutes les applications">←<span>Applications</span></a>` + MODES.map(m => `<button type="button" data-a="mode" data-v="${m[0]}" ${mode === m[0] ? 'aria-current="page"' : ''}>${m[1]}</button>`).join('');
  $('#vue').innerHTML = VUES[mode]();
  if (haut) { scrollTo(0, 0); const h = $('#vue h1'); if (h) h.focus({ preventScroll: true }); }
  else {
    ouverts.forEach(k => { const d = $(`[data-cle="${k}"]`); if (d) d.open = true; });
    if (cible) { const b = $(`#modes ${cible}, #vue ${cible}`); if (b) b.focus({ preventScroll: true }); }
  }
}
/* Amène un élément à l'écran, sous les onglets, s'il n'y est pas déjà */
function montrer(el) {
  const y = el && el.getBoundingClientRect().top;
  if (el && (y < 80 || y > innerHeight * .6)) el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
const echanger = (t, i, j) => { [t[i], t[j]] = [t[j], t[i]]; };
/* Chaque action renvoie true si elle ouvre un nouvel écran */
const ACTIONS = {
  mode: b => { mode = b.dataset.v; effacer = false; if (location.hash.slice(1) !== mode) history.replaceState(null, '', '#' + mode); return true; },
  etat: b => {
    noter(b.dataset.id, +b.dataset.v);
    if (+b.dataset.v === 3 && mode !== 'route') {       // étape réussie : elle se ferme et la suivante s'ouvre
      const d = b.closest('.etape'); if (d) { d.open = false; setTimeout(() => montrer($('.etape[open]')), 60); }
    }
  },
  freq: b => { FV.add(b.dataset.id); },
  demzero: () => { effacer = true; },
  nonzero: () => { effacer = false; },
  zero: () => {
    E = {}; S = ecranVierge(); effacer = false; FV.clear();
    try { localStorage.removeItem(CH.cle); localStorage.removeItem(CH.cle + '-ecran'); } catch (_) { /* navigateur sans stockage */ }
    return true;
  },
  but: b => { S.g = { pas: 'temps', but: +b.dataset.v }; return true; },
  gretour: () => { S.g = { pas: 'but' }; return true; },
  temps: b => { Object.assign(S.g, { temps: +b.dataset.v, niv: 0, i: 0, vu: false, file: TEST[0].slice(), pas: 'test' }); return true; },
  voir: () => { S.g.vu = true; },
  rep: b => {
    const g = S.g; noter(g.file[g.i], +b.dataset.v); g.vu = false; g.i++;
    // palier réussi : on teste le suivant (un palier vide est sauté) ; sinon la séance commence ici
    while (g.i >= g.file.length && g.niv < BUTS[g.but][2] && TEST[g.niv].every(id => acquis(C(id)))) g.file.push(...TEST[++g.niv]);
    if (g.i >= g.file.length) composer();
    return true;
  },
  suite: () => { composer(); return true; },
  grefaire: () => { S.g = { pas: 'but' }; return true; },
  sorte: b => { S.a.sorte = b.dataset.v; },
  tri: b => { S.a.tri[b.dataset.id] = +b.dataset.v; },
  comparer: () => { S.a.vu = true; return true; },
  retrier: () => { tirer(); return true; },
  apas: b => { S.a.pas = +b.dataset.v; return true; },
  atps: b => { S.a.tps = +b.dataset.v; },
  mettre: b => { S.a.prog.push(b.dataset.id); S.a.avis = false; },
  oter: b => { S.a.prog.splice(+b.dataset.v, 1); S.a.avis = false; },
  haut: b => { echanger(S.a.prog, +b.dataset.v, +b.dataset.v - 1); S.a.avis = false; },
  bas: b => { echanger(S.a.prog, +b.dataset.v, +b.dataset.v + 1); S.a.avis = false; },
  avis: () => { S.a.avis = true; setTimeout(() => montrer($('.conseils')), 60); },
  nouveau: () => { S.a.prog = []; S.a.avis = false; S.a.pas = 1; return true; }
};
document.addEventListener('click', ev => {
  const b = ev.target.closest('button[data-a]');
  if (!b) return;
  const a = b.dataset.a, haut = ACTIONS[a](b);
  dessiner(haut);
  if (!['mode', 'freq', 'demzero', 'nonzero', 'zero'].includes(a)) garder();      // rien n'est enregistré tant que l'élève n'a rien fait
});
addEventListener('hashchange', () => { if (demande() !== mode) { mode = demande(); dessiner(true); } });
dessiner(true);
}

return { lancer, n, l, fr, nuc, vec, rac };
})();
