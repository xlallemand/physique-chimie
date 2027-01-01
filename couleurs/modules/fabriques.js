/* ============================================================
   Fabriques de questions de l'application « Couleurs » (objet COU.Q).
   Chaque fabrique renvoie { theme, enonce (HTML), parties: [p] } : la même question sert dans
   les cours (« À toi », assets/cours.js), dans les séries (LA.serie), dans les exercices et
   dans le mode « Prévoir » du simulateur.
   q.rais : raisonnement étape par étape proposé en aide (raisonner.js), quand la question s'y prête.

   COU.Q.superposer([m, …])     lumières superposées sur un écran blanc (synthèse additive)
   COU.Q.obtenir(m)             sous-pixels à allumer sur un écran
   COU.Q.complementaire(m)      couleur complémentaire
   COU.Q.transmet(f)            lumières qui traversent un filtre (lumière blanche)
   COU.Q.filtres(src, [f, …])   lampe src, un ou deux filtres : couleur de l'écran
   COU.Q.peintures([m, …])      mélange de peintures ; COU.Q.encres(m) : encres à superposer
   COU.Q.synthese([ids])        additive ou soustractive ? (grille, une situation par ligne)
   COU.Q.phenomenes(n)          absorption, diffusion, transmission (grille)
   COU.Q.diffuse(x)             lumières diffusées par un objet en lumière blanche
   COU.Q.objet(x, l)            couleur perçue d'un objet x sous la lumière l
   COU.Q.eteindre(x)            lumière sous laquelle l'objet paraît noir
   COU.Q.atravers(x, f)         objet regardé à travers un filtre
   COU.Q.drapeau(d, l)          drapeau à trois bandes sous une lumière colorée (grille)
   COU.choixCouleur(q, bonne, opts)   partie « choix » parmi les huit couleurs
   COU.versCours(q), COU.avecAide(q)  question avec ses boutons d'aide (« Raisonner étape par étape », « Cercles
                                chromatiques »), pour un cours, une série
   COU.tirage(liste)            tirage sans remise : une fonction qui donne l'élément suivant
   ============================================================ */
(function () {
  'use strict';
  const COU = window.COU, LA = window.LA;
  const { NOM, FEM, ORDRE, prim, lier, somme, etF, lesLum, leset, past, cal, OBJETS, adj } = COU;
  const { fig, demo, o, hasard, melanger } = LA, { ET } = COU;
  const Maj = LA.cap;

  // tirage sans remise (la liste est mélangée de nouveau quand elle est épuisée)
  function tirage(liste) { let L = []; return () => { if (!L.length) L = melanger(liste); return L.pop(); }; }

  // choix parmi les huit couleurs, toujours dans le même ordre ; opts.diag(m) → diagnostic de chaque erreur
  function choixCouleur(q, bonne, opts) {
    opts = opts || {};
    const indices = {}, L = opts.couleurs || ORDRE;
    L.forEach(m => { if (m !== bonne && opts.diag) indices[m] = opts.diag(m); });
    return { type: 'choix', q, options: L.map(m => o(String(m), past(m))), bonne: String(bonne), melanger: false, colonne: false, indices, solution: opts.solution, figure: opts.figure };
  }
  // choix d'un ensemble de lumières : « rouge et verte »
  const choixLumieres = (q, L, bonne, opts) => Object.assign({ type: 'choix', q, options: L.map(m => o(String(m), m ? Maj(etF(m)) : 'Aucune')), bonne: String(bonne), colonne: false }, opts);

  /* ---------- synthèse additive ---------- */
  // disques bien placés pour 2 ou 3 lumières
  const disques = M => (M.length === 2 ? [[.36, .5], [.64, .5]] : [[.5, .36], [.4, .63], [.6, .63]]).map(([x, y], k) => ({ x, y, r: M.length === 2 ? .4 : .33, m: M[k] }));
  // rayon et écart ramenés à la hauteur : mêmes proportions quelle que soit la largeur, le tout réduit sur un écran très étroit
  const poser = (M, W, H) => {
    const D = disques(M), k = Math.min(1, (W / 2 - 6) / Math.max(...D.map(d => (Math.abs(d.x - .5) * 1.9 + d.r) * H)));
    return D.map(d => Object.assign(d, { x: .5 + (d.x - .5) * 1.9 * H / W * k, y: .5 + (d.y - .5) * k, r: d.r * k }));
  };
  const figScene = (M, cache) => fig(W => { const w = Math.min(W, 460), H = 210; return COU.svgScene(w, poser(M, w, H), { H, cache }); }, 'cou-fig');

  function superposer(M) {
    const res = M.reduce((a, b) => a | b, 0), sec = M.filter(m => prim(m).length > 1);
    return {
      theme: 'Lumières superposées',
      enonce: `<p>Dans une salle sombre, on superpose sur un écran blanc ${M.length > 2 ? 'trois lumières' : 'deux lumières'} : ${lier(M.map(m => past(m, FEM[m])))}.</p>${figScene(M, true)}`,
      parties: [choixCouleur(`Quelle couleur vois-tu là où ${M.length > 2 ? 'les trois lumières' : 'elles'} se superposent ?`, res, {
        diag: m => (m === 0 ? 'Le noir, c\'est l\'absence de lumière : ajouter des lumières ne peut pas en donner. Ne raisonne pas comme avec des peintures.'
          : M.includes(m) ? `La lumière ${FEM[m]} n'est pas seule à cet endroit : une autre lumière s'y ajoute.`
            : `Les lumières reçues contiennent ${leset(res)}. ${(res & m) !== res ? `Dans ta réponse, il manque ${leset(res & ~m)}.` : `Il n'y a pas de lumière ${FEM[m & ~res]}.`}`),
        solution: demo([...sec.map(m => `> lumière ${FEM[m]} : ${somme(m)}`), `${M.map(m => NOM[m]).join(' + ')}${sec.length ? ' = ' + (somme(res)) : ''}`, `= ${cal(NOM[res])}`]) + figScene(M, false),
      })],
    };
  }

  function obtenir(m) {
    const L = m === 0 ? [0, 7, 1, 4] : melanger([3, 5, 6, 7]);
    return {
      theme: 'Pixel d\'un écran',
      enonce: `<p>Un pixel d'écran contient trois minuscules sources de lumière (sous-pixels) : une rouge, une verte, une bleue. Ce pixel paraît ${past(m)}.</p>`,
      parties: [{ type: 'choix', q: 'Quels sous-pixels sont allumés ?', options: L.map(k => o(String(k), k ? Maj(COU.et(k)) : 'Aucun')), bonne: String(m), colonne: false,
        indices: Object.fromEntries(L.filter(k => k !== m).map(k => [k, k ? `Le pixel paraîtrait ${NOM[k]}.` : 'Sans aucune lumière, le pixel serait noir.'])),
        solution: m ? demo([`${somme(m)} = ${cal(NOM[m])}`]) : '<p>Noir : aucune lumière, les trois sous-pixels sont éteints.</p>' }],
    };
  }

  function complementaire(m) {
    const c = 7 - m;
    return {
      theme: 'Couleurs complémentaires', enonce: '',
      parties: [choixCouleur(`Quelle est la couleur complémentaire du ${past(m)} ?`, c, {
        couleurs: ORDRE.filter(k => k && k !== 7),
        diag: k => (k === m ? 'Deux couleurs complémentaires sont différentes : ensemble, leurs lumières donnent du blanc.'
          : `Lumières ${FEM[m]} et ${FEM[k]} superposées : ${(m | k) === 7 ? 'une même lumière primaire est comptée deux fois, le blanc n\'est pas équilibré.' : `on obtient du ${NOM[m | k]}, pas du blanc.`}`),
        solution: demo([`${NOM[m]} + ${NOM[c]} = ${somme(7)}`, `= ${cal('blanc')}`]) + `<p>Sur le cercle chromatique, ${NOM[m]} et ${NOM[c]} sont opposés par rapport au centre.</p>`,
      })],
    };
  }

  /* ---------- synthèse soustractive : filtres ---------- */
  const figFiltres = (src, F, cache) => fig(W => COU.svgFiltres(W, src, F, { cache }), 'cou-fig');

  // lignes « filtre jaune : absorbe le bleu, il reste rouge + vert »
  function etapes(src, F) {
    let m = src;
    return F.map(f => { const a = m & ~f; m &= f; return !a && !m ? `> filtre ${NOM[f]} : ne reçoit plus de lumière` : `> filtre ${NOM[f]} : ${a ? `absorbe ${leset(a)}` : 'n\'absorbe rien'} ; ${m ? `il reste ${leset(m)}` : 'il ne reste rien'}`; });
  }
  // une primaire absente, à qui la faute ?
  const bloque = (p, F) => F.find(f => !(f & p));

  function transmet(f) {
    const L = prim(f).length > 1 ? [f, 7 - f, 7, hasard([3, 5, 6].filter(k => k !== f))] : [f, 7 - f, 7, hasard([1, 2, 4].filter(k => k !== f))];
    return {
      theme: 'Rôle d\'un filtre', rais: { E: [ET.blanche(), ET.filtre(f)], fin: 'celle de la lumière transmise' }, enonce: `<p>On éclaire un filtre ${past(f)} avec de la lumière blanche.</p>`,
      parties: [choixLumieres('Quelles lumières primaires traversent le filtre ?', L, f, {
        indices: Object.fromEntries(L.filter(k => k !== f).map(k => [k, k === 7 ? 'Si tout passait, la lumière resterait blanche : le filtre serait incolore.' : k === 7 - f ? `Ce sont les lumières que le filtre absorbe. Il transmet celles de sa propre couleur.` : `La lumière transmise serait ${FEM[k]} : ce serait un filtre ${NOM[k]}.`])),
        solution: `<p>Un filtre ${NOM[f]} transmet ${lesLum(f)} et absorbe ${lesLum(7 - f)}.</p>` + figFiltres(7, [f]) })],
    };
  }

  function filtres(src, F) {
    const res = F.reduce((a, b) => a & b, src);
    return {
      theme: F.length > 1 ? 'Deux filtres' : 'Un filtre', rais: { E: [ET.lampe(src), ...F.map(ET.filtre)], fin: 'celle de l\'écran' },
      enonce: `<p>Une lampe émet une lumière ${past(src, FEM[src])}. Devant elle, on place ${F.length > 1 ? `un filtre ${past(F[0])} puis un filtre ${past(F[1])}` : `un filtre ${past(F[0])}`}.</p>${figFiltres(src, F, true)}`,
      parties: [choixCouleur('Quelle couleur vois-tu sur l\'écran blanc ?', res, {
        diag: m => {
          const ajout = m & ~src, trop = m & src & ~res, oubli = res & ~m;
          if (m === 0) return `Une lumière passe : ${lesLum(oubli)} ${prim(oubli).length > 1 ? 'traversent' : 'traverse'} ${F.length > 1 ? 'les deux filtres' : 'le filtre'}.`;
          if (ajout) return `Un filtre n'ajoute jamais de lumière : la lampe n'émet pas de lumière ${FEM[prim(ajout)[0]]}.`;
          if (trop) { const p = prim(trop)[0]; return `Le filtre ${NOM[bloque(p, F)]} absorbe ${lesLum(p)} : elle n'arrive pas sur l'écran.`; }
          return `Tu as oublié ${lesLum(oubli)} : rien ne l'absorbe.`;
        },
        solution: demo([`> lampe ${FEM[src]} : ${somme(src)}`, ...etapes(src, F), `écran : ${cal(NOM[res])}`]) + figFiltres(src, F) })],
    };
  }

  /* ---------- synthèse soustractive : peintures et encres ---------- */
  const figSurface = (src, m, nom, cache) => fig(W => COU.svgSurface(W, src, m, { nom, cache }), 'cou-fig');

  function peintures(M) {
    const res = M.reduce((a, b) => a & b, 7);
    return {
      theme: 'Mélange de peintures', rais: { E: [ET.blanche(), ...M.map(ET.peinture)], fin: 'celle du mélange' }, enonce: `<p>On mélange des peintures ${lier(M.map(m => past(m)))}, puis on regarde le mélange en lumière blanche.</p>`,
      parties: [choixCouleur('Quelle est la couleur du mélange ?', res, {
        diag: m => (m === 7 ? 'Tu as additionné des lumières. Ici, chaque peinture absorbe une partie de la lumière : le mélange est plus foncé.'
          : M.includes(m) ? `Le mélange absorbe aussi ce qu'${M.length > 2 ? 'absorbent les autres peintures' : 'absorbe l\'autre peinture'} : il n'est plus ${NOM[m]}.`
            : m === 0 ? `Il reste de la lumière : ${lesLum(res)} n'est absorbée par aucune des deux peintures.`
              : `Le mélange absorbe tout ce qu'absorbe chaque peinture : ${lier(M.map(k => `la peinture ${NOM[k]} absorbe ${leset(7 - k)}`))}.`),
        solution: demo(['> lumière blanche : rouge + vert + bleu', ...M.map((m, k) => { const r = M.slice(0, k + 1).reduce((a, b) => a & b, 7); return `> peinture ${NOM[m]} : absorbe ${leset(7 - m)} ; ${r ? `il reste ${leset(r)}` : 'il ne reste rien'}`; }), `mélange : ${cal(NOM[res])}`]) + figSurface(7, res, 'mélange') })],
    };
  }

  const NOM_ENCRES = { 1: [5, 3], 2: [6, 3], 4: [6, 5], 0: [6, 5, 3] };
  function encres(m) {
    const txt = k => Maj(lier(NOM_ENCRES[k].map(x => NOM[x])));
    return {
      theme: 'Encres d\'une imprimante', enonce: `<p>Une imprimante dispose d'encres cyan, magenta et jaune. Elle doit imprimer un point ${past(m)} sur du papier blanc.</p>`,
      parties: [{ type: 'choix', q: 'Quelles encres doit-elle superposer ?', options: [1, 2, 4, 0].map(k => o(String(k), txt(k))), bonne: String(m), colonne: false,
        indices: Object.fromEntries([1, 2, 4, 0].filter(k => k !== m).map(k => [k, k ? `Ces deux encres absorbent ${leset(7 - k)} : il ne reste que ${leset(k)}.` : 'Les trois encres absorbent toute la lumière : on obtiendrait du noir.'])),
        solution: m ? demo([`> pour voir ${leset(m)}, il faut absorber ${leset(7 - m)}`, ...NOM_ENCRES[m].map(k => `> l'encre ${NOM[k]} absorbe ${leset(7 - k)}`), `${NOM_ENCRES[m].map(k => NOM[k]).join(' + ')} → ${cal(NOM[m])}`])
          : demo(['> le cyan absorbe le rouge, le magenta le vert, le jaune le bleu', `les trois ensemble : ${cal('noir')}`]) }],
    };
  }

  /* ---------- choisir la synthèse ---------- */
  const SITUATIONS = [
    { id: 'tel', t: 'Écran de téléphone', b: 'a', r: 'les sous-pixels émettent des lumières qui s\'ajoutent dans l\'œil' },
    { id: 'scene', t: 'Deux projecteurs éclairent le même endroit d\'une scène', b: 'a', r: 'les deux lumières s\'ajoutent' },
    { id: 'del', t: 'Lampe à trois DEL : rouge, verte et bleue', b: 'a', r: 'les trois lumières émises s\'ajoutent' },
    { id: 'video', t: 'Vidéoprojecteur qui superpose trois faisceaux sur un écran', b: 'a', r: 'les trois lumières s\'ajoutent' },
    { id: 'impr', t: 'Photo imprimée en couleur', b: 's', r: 'chaque encre absorbe une partie de la lumière blanche' },
    { id: 'peint', t: 'Tubes de peinture mélangés sur une palette', b: 's', r: 'chaque peinture absorbe une partie de la lumière' },
    { id: 'filtre', t: 'Deux filtres colorés placés l\'un derrière l\'autre', b: 's', r: 'chaque filtre absorbe une partie de la lumière' },
    { id: 'sirop', t: 'Sirops de menthe et de grenadine mélangés dans un verre d\'eau', b: 's', r: 'les colorants absorbent chacun une partie de la lumière' },
  ];
  function synthese(ids) {
    const L = ids ? ids.map(i => SITUATIONS.find(s => s.id === i)) : melanger(melanger(SITUATIONS.filter(s => s.b === 'a')).slice(0, 2).concat(melanger(SITUATIONS.filter(s => s.b === 's')).slice(0, 2)));
    return {
      theme: 'Choisir la synthèse', enonce: '',
      parties: [{ type: 'grille', q: 'Quelle synthèse utilises-tu pour expliquer la couleur observée ?', options: [o('a', 'Additive'), o('s', 'Soustractive')],
        lignes: L.map(s => ({ id: s.id, label: s.t, bonne: s.b, apres: Maj(s.r) + '.', indices: { a: `« ${s.t} » : aucune source n'émet ici plusieurs lumières qui s'ajoutent. Cherche ce qui absorbe la lumière.`, s: `« ${s.t} » : ici, plusieurs lumières sont émises. Est-ce qu'elles s'ajoutent ou est-ce que quelque chose les absorbe ?` } })),
        solution: '<p>Des <b>lumières</b> qui s\'ajoutent : synthèse additive. De la <b>matière</b> (filtre, encre, peinture, colorant) qui absorbe : synthèse soustractive.</p>' }],
    };
  }

  /* ---------- absorption, diffusion, transmission ---------- */
  const PHENOMENES = [
    { id: 'vitre', t: 'La lumière du jour entre par une vitre.', b: 't', r: 'la lumière traverse la vitre' },
    { id: 'sirop', t: 'On voit la table à travers un verre de sirop.', b: 't', r: 'la lumière traverse le sirop' },
    { id: 'lunettes', t: 'Avec des lunettes à verres jaunes, on voit le paysage en jaune.', b: 't', r: 'les verres laissent passer une partie de la lumière jusqu\'à l\'œil' },
    { id: 'cinema', t: 'Tous les spectateurs voient l\'image sur l\'écran du cinéma, où qu\'ils soient assis.', b: 'd', r: 'l\'écran renvoie la lumière dans toutes les directions' },
    { id: 'feuille', t: 'Une feuille blanche éclairée est visible de toute la classe.', b: 'd', r: 'la feuille renvoie la lumière dans toutes les directions' },
    { id: 'lune', t: 'On voit la Lune, éclairée par le Soleil.', b: 'd', r: 'le sol de la Lune renvoie la lumière du Soleil dans toutes les directions' },
    { id: 'tshirt', t: 'Un tee-shirt noir chauffe vite au soleil.', b: 'a', r: 'il garde presque toute la lumière reçue, qui l\'échauffe' },
    { id: 'capteur', t: 'Un chauffe-eau solaire est peint en noir pour capter l\'énergie de la lumière.', b: 'a', r: 'la surface noire garde presque toute la lumière reçue' },
    { id: 'rideau', t: 'Un rideau noir arrête la lumière et ne la renvoie pas.', b: 'a', r: 'la lumière n\'est ni transmise, ni renvoyée' },
  ];
  function phenomenes() {
    const L = melanger(['t', 'd', 'a'].map(b => hasard(PHENOMENES.filter(p => p.b === b))));
    const ind = { t: 'Transmise : la lumière <b>traverse</b> la matière.', d: 'Diffusée : la lumière est <b>renvoyée</b> dans toutes les directions.', a: 'Absorbée : la lumière <b>reste</b> dans la matière.' };
    return {
      theme: 'Absorption, diffusion, transmission', enonce: '', sansAide: true,
      parties: [{ type: 'grille', q: 'Quel phénomène explique surtout chaque observation ?', options: [o('a', 'Absorption'), o('d', 'Diffusion'), o('t', 'Transmission')],
        lignes: L.map(s => ({ id: s.id, label: s.t, bonne: s.b, apres: Maj(s.r) + '.', indices: ind })) }],
    };
  }

  /* ---------- couleur des objets ---------- */
  const figObjet = (x, l, cache) => fig(W => COU.svgScenette(W, x, l, { cache }), 'cou-fig');
  const pron = x => (x.f ? 'la' : 'le');

  function diffuse(x) {
    const L = [...new Set(prim(x.m).length > 1 ? [x.m, 7 - x.m, 7, hasard([3, 5, 6].filter(k => k !== x.m))] : [x.m, 7 - x.m, 7, hasard([1, 2, 4].filter(k => k !== x.m))])].filter(k => k || x.m === 0);
    if (x.m === 0 || x.m === 7) L.splice(0, L.length, 7, 0, 1, 6);
    return {
      theme: 'Lumières diffusées', rais: { E: [ET.blanche(), ET.objet(x)], fin: 'celle ' + x.du }, enonce: `<p>${Maj(x.un)} est éclairé${x.f ? 'e' : ''} en lumière blanche.</p>`,
      parties: [choixLumieres(`Quelles lumières primaires ${x.le} diffuse-t-${x.f ? 'elle' : 'il'} ?`, L, x.m, {
        indices: Object.fromEntries(L.filter(k => k !== x.m).map(k => [k, k === 7 - x.m && x.m && x.m !== 7 ? 'Ce sont les lumières absorbées : elles n\'arrivent pas à ton œil.' : k ? `L'œil recevrait ${lesLum(k)} : ${x.le} paraîtrait ${adj(x, k)}.` : `Sans lumière diffusée, ${x.le} paraîtrait ${adj(x, 0)}.`])),
        solution: `<p>${Maj(x.le)} ${x.m ? 'diffuse' : 'ne diffuse'} ${lesLum(x.m)} et ${x.m === 7 ? 'n\'absorbe' : 'absorbe'} ${lesLum(7 - x.m)}.</p>` + figSurface(7, x.m, x.nom) })],
    };
  }

  function objet(x, l) {
    const res = x.m & l;
    return {
      theme: 'Objet éclairé en lumière colorée', rais: { E: [ET.lampe(l), ET.objet(x)], fin: 'celle ' + x.du },
      enonce: `<p>${Maj(x.un)} est éclairé${x.f ? 'e' : ''} par une lumière ${past(l, FEM[l])}.</p>${figObjet(x, l, true)}`,
      parties: [choixCouleur(`De quelle couleur ${pron(x)} vois-tu ?`, res, {
        diag: m => (m === x.m ? `C'est sa couleur en lumière blanche. Ici, la lampe n'émet pas de lumière ${FEM[prim(x.m & ~l)[0]]} : ${x.le} ne peut pas en diffuser.`
          : m === l ? `C'est la couleur de la lampe. Mais ${x.le} absorbe ${lesLum(l & ~x.m)}.`
            : m === 0 ? `Une partie de la lumière est bien diffusée : ${lesLum(res)}.`
              : m & ~l ? `La lampe n'émet pas de lumière ${FEM[prim(m & ~l)[0]]} : ${x.le} ne peut pas en diffuser.`
                : m & ~x.m ? `${Maj(x.le)} absorbe ${lesLum(prim(m & ~x.m)[0])}.`
                  : `Tu as oublié ${lesLum(res & ~m)}, reçue et diffusée.`),
        solution: demo([`> la lampe émet : ${somme(l)}`, `> ${x.le} peut diffuser : ${somme(x.m) || 'aucune lumière'}`, `commun aux deux : ${cal(res ? somme(res) : 'rien')}`, `${x.le} paraît ${cal(adj(x, res))}`]) + figSurface(l, x.m, x.nom) })],
    };
  }

  function eteindre(x) {
    const bon = hasard([1, 2, 4, 6, 5, 3].filter(l => !(l & x.m))), autres = melanger([1, 2, 4, 6, 5, 3].filter(l => l & x.m)).slice(0, 3);
    const L = ORDRE.filter(l => l === bon || autres.includes(l));
    return {
      theme: 'Faire paraître un objet noir', enonce: `<p>On veut que ${x.un.replace(/^une? /, x.f ? 'la ' : 'le ')} paraisse ${adj(x, 0)}.</p>`,
      parties: [{ type: 'choix', q: 'Par quelle lumière faut-il l\'éclairer ?', options: L.map(m => o(String(m), past(m, FEM[m]))), bonne: String(bon), melanger: false, colonne: false,
        indices: Object.fromEntries(autres.map(m => [m, `Cette lumière contient ${leset(m & x.m)}, que ${x.le} diffuse.`])),
        solution: demo([`> ${x.le} diffuse ${lesLum(x.m)}`, `> la lumière ${FEM[bon]} n'en contient pas : elle est entièrement absorbée`, `${x.le} paraît ${cal(adj(x, 0))}`]) }],
    };
  }

  function atravers(x, f) {
    const res = x.m & f;
    return {
      theme: 'Objet vu à travers un filtre', rais: { E: [ET.blanche(), ET.objet(x), ET.filtre(f)], fin: 'celle que tu vois' }, enonce: `<p>En lumière blanche, tu regardes ${x.un} à travers un filtre ${past(f)}.</p>`,
      parties: [choixCouleur(`De quelle couleur ${pron(x)} vois-tu ?`, res, {
        diag: m => (m === 0 ? `Une partie de la lumière diffusée traverse le filtre : ${lesLum(res)}.`
          : m === (x.m | f) && m !== x.m && m !== f ? 'Le filtre n\'ajoute pas sa couleur : il retire de la lumière.'
            : m & ~x.m ? `${Maj(x.le)} ne diffuse pas de lumière ${FEM[prim(m & ~x.m)[0]]}, et un filtre n'ajoute jamais de lumière.`
              : m & ~f ? `Le filtre ${NOM[f]} absorbe ${lesLum(prim(m & ~f)[0])}.` : `Tu as oublié ${lesLum(res & ~m)}, qui traverse le filtre.`),
        solution: demo([`> ${x.le} diffuse ${lesLum(x.m)}`, `> le filtre ${NOM[f]} transmet ${lesLum(f)}`, `commun aux deux : ${cal(res ? somme(res) : 'rien')}`, `${x.le} paraît ${cal(adj(x, res))}`]) })],
    };
  }

  const DRAPEAUX = [
    { id: 'fr', nom: 'de la France', b: [4, 7, 1] }, { id: 'it', nom: 'de l\'Italie', b: [2, 7, 1] },
    { id: 'be', nom: 'de la Belgique', b: [0, 3, 1] }, { id: 'ro', nom: 'de la Roumanie', b: [4, 3, 1] },
    { id: 'ml', nom: 'du Mali', b: [2, 3, 1] },
  ];
  function svgDrapeau(b, l) {
    return `<svg viewBox="0 0 150 100" width="150" height="100" class="cou-svg cou-drapeau" role="img" aria-label="Drapeau à trois bandes : ${b.map(m => NOM[m & l]).join(', ')}">${b.map((m, k) => `<rect x="${k * 50}" width="50" height="100" fill="${COU.HEX[m & l]}"/>`).join('')}<rect x=".75" y=".75" width="148.5" height="98.5" fill="none" stroke="#8d8f94" stroke-width="1.5"/></svg>`;
  }
  // une ligne par bande, réponses parmi noir, rouge, vert, bleu (et la lumière si elle n'est pas primaire)
  function drapeau(d, l) {
    const opt = [1, 2, 4, 0].concat([l].filter(m => ![0, 1, 2, 4].includes(m)));
    return {
      theme: 'Drapeau en lumière colorée', rais: { L: d.b.map(m => ({ nom: `bande ${FEM[m]}`, E: [ET.lampe(l), ET.bande(m)], fin: 'celle de la bande' })) },
      enonce: `<p>Le drapeau ${d.nom} est éclairé par une lumière ${past(l, FEM[l])}. Le voici en lumière blanche :</p><p class="cou-centre">${svgDrapeau(d.b, 7)}</p>`,
      parties: [{ type: 'grille', q: 'De quelle couleur vois-tu chaque bande ?', options: opt.map(m => o(String(m), past(m))),
        lignes: d.b.map((m, k) => ({ id: 'b' + k, label: `Bande ${FEM[m]}`, bonne: String(m & l),
          indices: Object.fromEntries(opt.filter(x => x !== (m & l)).map(x => [x, x === m ? `Bande ${FEM[m]} : c'est sa couleur en lumière blanche. Que reçoit-elle ici ?` : x === 0 ? `Bande ${FEM[m]} : elle peut diffuser ${lesLum(m & l)}.` : x & ~l ? `Bande ${FEM[m]} : la lampe n'émet pas de lumière ${FEM[prim(x & ~l)[0]]}.` 
            : x & ~m ? `Bande ${FEM[m]} : elle absorbe ${lesLum(prim(x & ~m)[0])}.` : `Bande ${FEM[m]} : elle diffuse aussi ${lesLum(m & l & ~x)}.`])),
        })),
        solution: `<p>Chaque bande ne diffuse que la lumière qu'elle reçoit <b>et</b> qu'elle peut diffuser.</p><p class="cou-centre">${svgDrapeau(d.b, l)}</p>` }],
    };
  }

  // dans un cours, les grilles deviennent un outil « perso » (assets/cours.js)
  const versCours = q => Object.assign({}, q, { titre: q.theme, enonce: (q.enonce || '') + (q.sansAide ? '' : q.rais ? COU.boutonRais(q.rais, COU.boutonAide()) : `<p class="cou-aide-p">${COU.boutonAide()}</p>`), parties: q.parties.map(p => (p.type === 'grille' ? LA.versCours(p) : p)) });

  // dans une série : le bouton des cercles chromatiques à côté du thème, le raisonnement sous l'énoncé
  const avecAide = q => q.sansAide ? q : Object.assign({}, q, { theme: `${q.theme} ${COU.boutonAide()}`, enonce: (q.enonce || '') + (q.rais ? COU.boutonRais(q.rais) : '') });

  Object.assign(COU, { avecAide, tirage, choixCouleur, choixLumieres, figScene, figFiltres, figSurface, figObjet, svgDrapeau, DRAPEAUX, versCours,
    Q: { superposer, obtenir, complementaire, transmet, filtres, peintures, encres, synthese, phenomenes, diffuse, objet, eteindre, atravers, drapeau } });
})();
