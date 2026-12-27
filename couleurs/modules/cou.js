/* ============================================================
   Application « Couleurs » (Première spécialité, chapitre 9).

   Le moteur de questions (séries, exercices, figures à la largeur disponible,
   outils placés dans du HTML) est celui de « Lunette astronomique », objet LA :
     ../../lunette-astronomique/modules/la.js
   Ce fichier, chargé juste après la.js, donne à l'application son propre plan
   (SOM.init remplace celui de la lunette) et le modèle de couleur du chapitre.

   MODÈLE À TROIS LUMIÈRES (vision trichromatique)
   Une lumière, un filtre ou un objet est un nombre de 0 à 7 : la somme des lumières
   primaires qu'il contient, transmet ou diffuse.
       rouge = 1, vert = 2, bleu = 4
       0 noir · 1 rouge · 2 vert · 3 jaune · 4 bleu · 5 magenta · 6 cyan · 7 blanc
     additionner des lumières      a | b     (synthèse additive)
     passer par un filtre, un objet  a & b   (synthèse soustractive, couleur des objets)

   COU.NOM[m], COU.FEM[m]     nom (« vert ») et adjectif féminin (« verte »)
   COU.HEX[m]                 couleur affichée ; COU.melange(r, v, b) : intensités de 0 à 1
   COU.prim(m)                primaires contenues : [1, 2] pour le jaune
   COU.somme(m)               « rouge + vert » ; COU.et(m) : « rouge et vert » ; COU.etF(m) : « rouge et verte »
   COU.past(m, texte)         pastille de couleur suivie de son nom (HTML)
   COU.OBJETS                 objets du simulateur et des questions { id, nom, le, du, m }
   COU.PLAN, COU.menu(cle), COU.accueil(zone)
   ============================================================ */
(function () {
  'use strict';

  const PLAN = [
    { n: 1, titre: 'Synthèse additive et synthèse soustractive', desc: 'À savoir faire : prévoir la couleur obtenue en superposant des lumières, en plaçant des filtres ou en mélangeant des peintures', fiche: 'fiche_1', sousModules: true,
      parties: [
        { nom: 'Synthèse additive', slug: 'additive', cours: 'module_1a_cours', noms: { cours: 'Cours : synthèse additive (lumières)' } },
        { nom: 'Synthèse soustractive', slug: 'soustractive', cours: 'module_1b_cours', noms: { cours: 'Cours : synthèse soustractive (filtres, peintures)' } },
        { nom: 'Synthèses', questions: 'module_1_questions' }] },
    { n: 2, titre: 'Couleur des objets', desc: 'À savoir faire : prévoir la couleur d\'un objet selon la lumière qui l\'éclaire (absorption, diffusion, transmission)', fiche: 'fiche_2',
      parties: [{ nom: 'Couleur des objets', cours: 'module_2_cours', questions: 'module_2_questions' }] },
    { n: 3, titre: 'Simulateur de couleurs', desc: 'Projecteurs, filtres, peintures, objet éclairé : observe, puis prévois la couleur, avec les cercles chromatiques en aide',
      parties: [{ nom: 'Simulateur de couleurs', simulation: 'module_3_simulation', noms: { simulation: 'Simulateur : mélanges et couleur des objets' } }] },
    { n: 4, titre: 'Exercices', desc: 'Écran, théâtre, filtres, imprimante, drapeau, lunettes 3D : six exercices courts', exercices: 'module_4', exNom: 'Exercices 1 à 6', nbEx: 6 },
  ];
  window.SOM.init({ nom: 'Couleurs', id: 'couleurs', cleEx: 'couleurs-exercices', plan: PLAN });

  /* ---------- noms ---------- */
  const NOM = ['noir', 'rouge', 'vert', 'jaune', 'bleu', 'magenta', 'cyan', 'blanc'];
  const FEM = ['noire', 'rouge', 'verte', 'jaune', 'bleue', 'magenta', 'cyan', 'blanche'];
  // ordre des réponses proposées : toujours le même, primaires puis secondaires
  const ORDRE = [1, 2, 4, 6, 5, 3, 7, 0];
  const PRIMAIRES = [1, 2, 4], SECONDAIRES = [6, 5, 3];

  /* ---------- couleurs affichées (données du chapitre, comme les constantes VEC.C) ----------
     Mêmes teintes que les cercles chromatiques de terminale (analyse-physique/modules/figures.js). */
  const HEX = ['#14151a', '#e8231e', '#2fbf45', '#f7e61a', '#2f52e0', '#dc35d6', '#1cc6e0', '#ffffff'];
  // rayons dessinés sur fond sombre : un peu plus clairs, pour rester bien visibles
  const RAYON = { 1: '#ff5045', 2: '#3ddc58', 4: '#6d8cff' };
  const rvb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const RVB = HEX.map(rvb);
  // couleur obtenue pour trois intensités entre 0 et 1 : interpolation entre les huit couleurs ci-dessus
  function melange(r, v, b) {
    const c = [0, 0, 0];
    for (let m = 0; m < 8; m++) {
      const p = (m & 1 ? r : 1 - r) * (m & 2 ? v : 1 - v) * (m & 4 ? b : 1 - b);
      for (let k = 0; k < 3; k++) c[k] += p * RVB[m][k];
    }
    return '#' + c.map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
  }
  // encre du texte posé sur une couleur : foncée sur les couleurs claires
  const TEXTE = m => ([2, 3, 6, 7].includes(m) ? '#16181d' : '#ffffff');

  /* ---------- écritures ---------- */
  const prim = m => PRIMAIRES.filter(p => m & p);
  const lier = L => (L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' et ' + L[L.length - 1]);
  const somme = m => prim(m).map(p => NOM[p]).join(' + ');
  const et = m => lier(prim(m).map(p => NOM[p]));
  const etF = m => lier(prim(m).map(p => FEM[p]));
  // « la lumière rouge », « les lumières rouge et verte », « aucune lumière »
  const lesLum = m => (!m ? 'aucune lumière' : prim(m).length > 1 ? `les lumières ${etF(m)}` : `la lumière ${etF(m)}`);
  // « le rouge », « le rouge et le vert »
  const leset = m => lier(prim(m).map(p => 'le ' + NOM[p]));
  const past = (m, t) => `<span class="cou-past"><i style="background:${HEX[m]}"></i>${t == null ? NOM[m] : t}</span>`;
  const cal = h => `<span class="c">${h}</span>`;

  /* ---------- objets : couleur en lumière blanche (m) ---------- */
  const OBJETS = [
    { id: 'tomate', nom: 'tomate', le: 'la tomate', du: 'de la tomate', un: 'une tomate rouge', m: 1, f: true },
    { id: 'poivron', nom: 'poivron', le: 'le poivron', du: 'du poivron', un: 'un poivron vert', m: 2 },
    { id: 'maillot', nom: 'maillot', le: 'le maillot', du: 'du maillot', un: 'un maillot bleu', m: 4 },
    { id: 'citron', nom: 'citron', le: 'le citron', du: 'du citron', un: 'un citron jaune', m: 3 },
    { id: 'fleur', nom: 'fleur', le: 'la fleur', du: 'de la fleur', un: 'une fleur magenta', m: 5, f: true },
    { id: 'seau', nom: 'seau', le: 'le seau', du: 'du seau', un: 'un seau cyan', m: 6 },
    { id: 'tasse', nom: 'tasse', le: 'la tasse', du: 'de la tasse', un: 'une tasse blanche', m: 7, f: true },
    { id: 'chapeau', nom: 'chapeau', le: 'le chapeau', du: 'du chapeau', un: 'un chapeau noir', m: 0 },
  ];
  const adj = (x, m) => (x.f ? FEM : NOM)[m];

  window.COU = {
    PLAN, NOM, FEM, ORDRE, PRIMAIRES, SECONDAIRES, HEX, RAYON, melange, TEXTE,
    prim, lier, somme, et, etF, lesLum, leset, past, cal, OBJETS, adj,
    menu: cle => window.SOM.menu(cle),
    accueil: zone => window.SOM.accueil(zone),
  };
})();
