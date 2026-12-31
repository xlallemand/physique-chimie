// Applique les réglages de l'enseignant (reglages.js) aux données calculées (competences.js).
// Commun à la TSpé et à la STI2D. Ordre de chargement : competences.js et reglages.js du niveau, puis ce fichier ;
// ensuite, lire window.COMPETENCES (TSpé) ou window.COMPETENCES_STI2D.
const insecables = t => t.replace(/ ([:;?!»=/])/g, '\u00a0$1').replace(/([«=/]) /g, '$1\u00a0');
window.appliquerReglages = function (chapitres, seuils, reglages) {
  const r = reglages || {}, s = Object.assign({ s1a: 0.15, s2: 0.20, s3: 0.08 }, seuils, r.seuils);
  const copie = JSON.parse(JSON.stringify(chapitres));
  // niveau calculé : D ou F → 1a ou 1b, les autres → 2, 3 ou 4 selon la fréquence
  const calcul = k => 'DF'.includes(k.nature)
    ? (k.freq >= s.s1a ? '1a' : '1b')
    : (k.freq >= s.s2 ? '2' : k.freq >= s.s3 ? '3' : '4');
  const poser = (k, n) => {
    k.niveau = +n[0];
    if (n[1]) k.rang = n[1]; else delete k.rang;
  };
  // compétences ajoutées à la main : elles n'ont pas été comptées dans les sujets de bac
  for (const a of r.ajouts || []) {
    const c = copie.find(x => x.n === a.chapitre);
    if (!c) continue;
    const k = { id: a.id, nature: a.nature || 'M', texte: a.texte, exercices: (a.exercices || []).map(String), nb: null, sur: null, freq: null, sujets: [], ajout: true };
    if (a.formule) k.formule = a.formule;
    poser(k, a.niveau || '4');
    c.competences.push(k);
  }
  for (const c of copie) {
    c.competences = c.competences.filter(k => {
      if (k.ajout) return true;
      const m = (r.competences || {})[k.id] || {};
      poser(k, m.niveau || calcul(k));
      for (const cle of ['texte', 'formule', 'exercices']) if (m[cle] !== undefined) k[cle] = cle === 'exercices' ? m[cle].map(String) : m[cle];
      return !m.masquee;
    });
    for (const k of c.competences) for (const cle of ['texte', 'formule']) if (k[cle]) k[cle] = insecables(k[cle]);
  }
  return copie;
};
// la page de relecture garde les données d'origine : elle pose window.SANS_REGLAGES avant de charger ce fichier
if (!window.SANS_REGLAGES) for (const nom of ['COMPETENCES', 'COMPETENCES_STI2D'])
  if (window[nom]) window[nom] = appliquerReglages(window[nom], window.SEUILS_NIVEAUX, window.REGLAGES);
