/* ============================================================
   Exercices du module 4 (application « Couleurs ») : format de assets/exercices-feuille.js.
   1. écran de téléphone, 2. ombres colorées au théâtre (synthèse additive)
   3. filtres devant une lampe, 4. imprimante (synthèse soustractive)
   5. drapeau en lumière colorée, 6. lunettes 3D (couleur des objets)
   COU.EX = { EXERCICES, GROUPES_EX }
   ============================================================ */
(function () {
  'use strict';
  const COU = window.COU, LA = window.LA;
  const { NOM, FEM, HEX, Q, ET, choixCouleur, past, cal, figFiltres, svgDrapeau } = COU;
  const { o, demo, fig, txt } = LA;

  const G = [{ id: 'add', titre: 'Synthèse additive' }, { id: 'sous', titre: 'Synthèse soustractive' }, { id: 'obj', titre: 'Couleur des objets' }];
  // bouton « Raisonner étape par étape » sous l'intitulé d'une question
  const aide = r => ({ figure: z => { z.innerHTML = COU.boutonRais(r); } });
  // une question d'une fabrique, avec un autre intitulé
  const de = (q, texte) => Object.assign({}, q.parties[0], { q: texte }, q.rais ? aide(q.rais) : {});
  const ctx = h => `${h.replace(/<p>/g, '<p class="er-contexte">')}<p class="cou-aide-p">${COU.boutonAide()}</p>`;

  /* ---------- exercice 2 : la scène vue de dessus ---------- */
  function ombres(W) {
    W = Math.min(W, 440);
    const H = 236, ym = 34, yp = 196, yc = 118, c = W / 2, xr = W * .16, xv = W * .84, r = 13;
    const T = (x, y, t, k) => txt(x, y, t, Object.assign({ a: 'middle', c: '#f3f1ec', t: 12.5, g: 800 }, k));
    // ombre d'un projecteur : entre les deux droites tangentes au personnage
    const ombre = x => { const d = Math.hypot(c - x, yp - yc), a = Math.atan2(yp - yc, c - x), e = Math.asin(r / d); return [a - e, a + e].map(b => x + (yp - ym) / Math.tan(b)).sort((u, v) => u - v); };
    const O3 = ombre(xr), O1 = ombre(xv);
    let s = `<rect width="${W}" height="${H}" rx="14" fill="#1b1d23"/>`;
    [[xr, 1], [xv, 2]].forEach(([x, m]) => { s += `<path d="M${x},${yp} L${W * .04},${ym} L${W * .96},${ym} Z" fill="${HEX[m]}" opacity=".2"/>`; });
    [[xr, O3], [xv, O1]].forEach(([x, O]) => { s += O.map(u => `<line x1="${x}" y1="${yp}" x2="${u.toFixed(1)}" y2="${ym}" stroke="#b9bcc4" stroke-width="1.2" stroke-dasharray="4 4"/>`).join(''); });
    s += `<rect x="${W * .04}" y="${ym - 8}" width="${W * .92}" height="8" fill="#f3f1ec"/>`;
    s += T(c, 18, 'mur blanc', { c: '#b9bcc4', g: 700 });
    [[O1, '1'], [[c, c], '2'], [O3, '3']].forEach(([u, t]) => { const x = (u[0] + u[1]) / 2; s += `<circle cx="${x.toFixed(1)}" cy="${ym + 15}" r="11" fill="#f3f1ec"/>${T(x, ym + 19.5, t, { c: '#16181d', t: 13 })}`; });
    s += `<circle cx="${c}" cy="${yc}" r="${r}" fill="#8d8f94" stroke="#f3f1ec" stroke-width="1.5"/>${T(c, yc + 32, 'comédienne')}`;
    [[xr, 1], [xv, 2]].forEach(([x, m]) => { s += `<circle cx="${x}" cy="${yp}" r="10" fill="${HEX[m]}" stroke="#f3f1ec" stroke-width="1.5"/>${T(x, yp + 28, 'projecteur ' + NOM[m])}`; });
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="cou-svg" role="img" aria-label="Scène vue de dessus : projecteur rouge à gauche, projecteur vert à droite, comédienne au milieu. Zone 1 du mur, à gauche : la comédienne cache la lumière verte. Zone 2, au milieu : les deux lumières arrivent. Zone 3, à droite : la comédienne cache la lumière rouge.">${s}</svg>`;
  }

  /* ---------- exercice 6 : deux dessins sur fond blanc, lunettes rouge et cyan ---------- */
  function lunettes(W) {
    W = Math.min(W, 420);
    const H = 176, c = W / 2;
    const T = (x, y, t, k) => txt(x, y, t, Object.assign({ a: 'middle', c: '#16181d', t: 12.5, g: 800 }, k));
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="cou-svg" role="img" aria-label="Image sur fond blanc : une étoile rouge et un disque cyan. Lunettes : verre rouge pour l'œil gauche, verre cyan pour l'œil droit.">
      <rect x="1" y="1" width="${W - 2}" height="86" rx="10" fill="#ffffff" stroke="#8d8f94" stroke-width="1.5"/>
      <path d="M${c - 70},12 l7,16 17,1.5 -13,11.5 4,17 -15,-9 -15,9 4,-17 -13,-11.5 17,-1.5 z" fill="${HEX[1]}"/>${T(c - 70, 78, 'étoile rouge')}
      <circle cx="${c + 70}" cy="36" r="22" fill="${HEX[6]}"/>${T(c + 70, 78, 'disque cyan')}
      <path d="M${c - 90},118 q90,-14 180,0" fill="none" stroke="#55585f" stroke-width="5"/>
      <rect x="${c - 84}" y="112" width="72" height="40" rx="12" fill="${HEX[1]}" stroke="#55585f" stroke-width="4"/><rect x="${c + 12}" y="112" width="72" height="40" rx="12" fill="${HEX[6]}" stroke="#55585f" stroke-width="4"/>
      ${T(c - 48, 170, 'œil gauche')}${T(c + 48, 170, 'œil droit')}</svg>`;
  }

  const EXERCICES = [
    { id: '1', groupe: 'add', titre: 'Écran de téléphone', desc: 'Sous-pixels rouge, vert et bleu',
      contexte: ctx('<p>À la loupe, on voit que chaque pixel d\'un écran contient trois sous-pixels qui émettent de la lumière : un rouge, un vert, un bleu. À distance normale, l\'œil ne les distingue plus : leurs lumières s\'ajoutent.</p>'),
      parties: [
        de(Q.obtenir(3), 'a. Quels sous-pixels sont allumés pour un pixel jaune ?'),
        choixCouleur('b. Seuls les sous-pixels rouge et bleu sont allumés. Couleur du pixel ?', 5, { diag: m => (m === 1 || m === 4 ? 'L\'œil reçoit les deux lumières en même temps.' : m === 0 ? 'Des lumières arrivent à l\'œil : le pixel n\'est pas noir.' : `Le ${NOM[m]} correspond à : ${COU.somme(m)}.`), solution: demo([`rouge + bleu = ${cal('magenta')}`]) }),
        { type: 'choix', q: 'c. Comment un écran affiche-t-il du noir ?', bonne: 'e', colonne: true, options: [o('e', 'Il éteint les trois sous-pixels'), o('t', 'Il allume les trois sous-pixels au maximum'), o('n', 'Il allume un sous-pixel noir')],
          indices: { t: 'Les trois lumières ensemble donnent du blanc.', n: 'Une source ne peut pas émettre de « lumière noire » : le noir est l\'absence de lumière.' }, solution: '<p>Noir : aucune lumière n\'est émise.</p>' },
        { type: 'choix', q: 'd. Le sous-pixel rouge est au maximum, le vert à la moitié, le bleu éteint. Couleur du pixel ?', bonne: 'orange', colonne: false, options: ['orange', 'jaune', 'rose', 'violet'].map(t => o(t, t)),
          indices: { jaune: 'Pour du jaune, le rouge et le vert sont au même niveau. Ici, il y a moins de vert.', rose: 'Le rose contient aussi du bleu, qui est éteint ici.', violet: 'Le violet contient du bleu, qui est éteint ici.' },
          solution: `<p>Entre le rouge (pas de vert) et le jaune (autant de vert que de rouge) : <b>orange</b>. En réglant les trois intensités, l'écran affiche toutes les couleurs.</p>` },
      ] },
    { id: '2', groupe: 'add', titre: 'Ombres colorées au théâtre', desc: 'Deux projecteurs, une comédienne, un mur blanc',
      contexte: ctx('<p>Un projecteur rouge et un projecteur vert éclairent une comédienne placée devant un mur blanc. Le schéma montre la scène vue de dessus.</p>') + fig(ombres, 'cou-fig'),
      parties: [
        choixCouleur('a. Zone 2 : le mur reçoit les deux lumières. De quelle couleur est-il ?', 3, { diag: m => (m === 0 ? 'Des lumières qui s\'ajoutent ne donnent pas du noir.' : m === 1 || m === 2 ? 'Cette zone reçoit les deux lumières.' : m === 7 ? 'Il manque la lumière bleue pour obtenir du blanc.' : 'Il n\'y a pas de lumière bleue ici.'), solution: demo([`rouge + vert = ${cal('jaune')}`]) }),
        choixCouleur('b. Zone 3 : la comédienne cache le projecteur rouge. De quelle couleur est cette ombre ?', 2, { diag: m => (m === 0 ? 'Cette zone n\'est pas dans le noir : un projecteur l\'éclaire encore.' : m === 1 ? 'C\'est justement la lumière rouge qui n\'arrive plus ici.' : m === 3 ? 'Pour du jaune, il faudrait recevoir aussi la lumière rouge.' : 'Quelle lumière arrive encore dans cette zone ?'), solution: '<p>Seule la lumière verte arrive : l\'ombre est <b>verte</b>.</p>' }),
        choixCouleur('c. Et l\'ombre de la zone 1 ?', 1, { diag: m => (m === 2 ? 'Ici, c\'est la lumière verte qui est cachée.' : m === 0 ? 'Cette zone n\'est pas dans le noir : un projecteur l\'éclaire encore.' : 'Quelle lumière arrive encore dans cette zone ?'), solution: '<p>La comédienne cache le projecteur vert : seule la lumière rouge arrive, l\'ombre est <b>rouge</b>.</p>' }),
        choixCouleur('d. On ajoute un projecteur bleu. Couleur du mur là où les trois lumières arrivent ?', 7, { diag: m => (m === 0 ? 'Des lumières qui s\'ajoutent ne donnent pas du noir.' : 'Compte bien les trois lumières primaires.'), solution: demo(['rouge + vert + bleu', `= ${cal('blanc')}`]) }),
      ] },
    { id: '3', groupe: 'sous', titre: 'Filtres devant une lampe', desc: 'Un filtre, puis deux filtres',
      contexte: ctx('<p>Au labo, on dispose d\'une lampe blanche, d\'un écran blanc et de filtres rouge, vert, bleu, cyan et jaune.</p>'),
      parties: [
        de(Q.transmet(2), 'a. On place le filtre vert devant la lampe. Quelles lumières primaires le traversent ?'),
        de(Q.filtres(7, [2, 1]), 'b. On ajoute le filtre rouge derrière le filtre vert. Couleur de l\'écran ?'),
        { type: 'choix', q: 'c. On veut un écran rouge avec un seul filtre. Lequel ?', bonne: '1', melanger: false, colonne: false, options: [1, 2, 4, 6].map(m => o(String(m), past(m))),
          indices: { 2: 'Le filtre vert absorbe le rouge.', 4: 'Le filtre bleu absorbe le rouge.', 6: 'Le filtre cyan transmet le vert et le bleu, et absorbe justement le rouge.' }, solution: demo(['> il faut garder le rouge, absorber le vert et le bleu :', `filtre ${cal('rouge')}`]) },
        de(Q.filtres(7, [6, 3]), 'd. Plus difficile : on place le filtre cyan, puis le filtre jaune. Couleur de l\'écran ?'),
      ] },
    { id: '4', groupe: 'sous', titre: 'Imprimante', desc: 'Encres cyan, magenta, jaune et noire',
      contexte: ctx('<p>Une imprimante couleur utilise quatre cartouches : cyan, magenta, jaune et noir. Les encres sont déposées sur du papier blanc, que l\'on regarde en lumière blanche.</p>'),
      parties: [
        { type: 'choix', q: 'a. Quelle synthèse explique les couleurs imprimées ?', bonne: 's', colonne: true, options: [o('s', 'Soustractive : les encres absorbent une partie de la lumière'), o('a', 'Additive : les encres émettent des lumières qui s\'ajoutent')],
          indices: { a: 'Une encre n\'émet pas de lumière : dans le noir, on ne voit pas une photo imprimée.' }, solution: '<p>De la matière (l\'encre) absorbe une partie de la lumière blanche : synthèse soustractive.</p>' },
        COU.choixLumieres('b. Quelle lumière primaire l\'encre magenta absorbe-t-elle ?', [1, 2, 4], 2, { melanger: false, indices: { 1: 'Le magenta contient du rouge : cette lumière est renvoyée.', 4: 'Le magenta contient du bleu : cette lumière est renvoyée.' }, solution: '<p>La lumière <b>verte</b>, couleur complémentaire du magenta.</p>' }),
        de(Q.encres(2), 'c. Quelles encres superposer pour imprimer du vert ?'),
        { type: 'choix', q: 'd. En théorie, cyan + magenta + jaune donne du noir. Pourquoi ajouter une cartouche noire ?', bonne: 'r', colonne: true, options: [o('r', 'Les encres réelles n\'absorbent pas parfaitement : le mélange est brun foncé'), o('a', 'Le mélange des trois encres donne en réalité du blanc'), o('l', 'L\'encre noire émet la lumière noire qui manque')],
          indices: { a: 'Trois encres absorbent plus de lumière qu\'une seule : le mélange est très foncé.', l: 'La lumière noire dont on parle ici n\'existe pas : le noir est une absence de lumière.' }, solution: '<p>Le mélange réel laisse un brun foncé. L\'encre noire donne un vrai noir, et économise les trois autres.</p>' },
      ] },
    { id: '5', groupe: 'obj', titre: 'Drapeau en lumière colorée', desc: 'Bleu, blanc, rouge sous une lampe cyan',
      contexte: ctx('<p>Pendant un concert, le drapeau français est éclairé par des lampes colorées. En lumière blanche :</p>') + `<p class="cou-centre">${svgDrapeau([4, 7, 1], 7)}</p>`,
      parties: [
        COU.choixLumieres('a. Quelles lumières primaires la bande bleue absorbe-t-elle ?', [3, 4, 7, 6], 3, { indices: { 4: 'La bande diffuse le bleu : c\'est pour cela qu\'on la voit bleue.', 7: 'Si elle absorbait tout, elle serait noire.', 6: 'Elle est bleue : elle diffuse donc le bleu.' }, solution: '<p>Elle diffuse le bleu et absorbe le <b>rouge</b> et le <b>vert</b>.</p>' }),
        de(Q.drapeau({ nom: 'de la France', b: [4, 7, 1] }, 6), `b. Lampe ${past(6)} : de quelle couleur vois-tu chaque bande ?`),
        { type: 'choix', q: 'c. Sous quelle lumière les bandes blanche et rouge paraissent-elles de la même couleur ?', bonne: '1', melanger: false, colonne: false, options: [1, 2, 4, 6].map(m => o(String(m), past(m, FEM[m]))),
          indices: { 2: 'La bande blanche paraît verte, la bande rouge paraît noire.', 4: 'La bande blanche paraît bleue, la bande rouge paraît noire.', 6: 'La bande blanche paraît cyan, la bande rouge paraît noire.' },
          solution: `<p>En lumière rouge, les deux bandes diffusent le rouge ; la bande bleue paraît noire.</p><p class="cou-centre">${svgDrapeau([4, 7, 1], 1)}</p>` },
        { type: 'choix', q: 'd. Sous quelle lumière les bandes bleue et rouge paraissent-elles toutes les deux noires ?', bonne: '2', melanger: false, colonne: false, options: [1, 2, 4, 5].map(m => o(String(m), past(m, FEM[m]))),
          indices: { 1: 'La bande rouge diffuse cette lumière.', 4: 'La bande bleue diffuse cette lumière.', 5: 'Cette lumière contient du rouge et du bleu : chaque bande en diffuse une partie.' },
          solution: `<p>En lumière verte : ces deux bandes absorbent le vert.</p><p class="cou-centre">${svgDrapeau([4, 7, 1], 2)}</p>` },
      ] },
    { id: '6', groupe: 'obj', titre: 'Lunettes 3D', desc: 'Un verre rouge, un verre cyan, deux dessins',
      contexte: ctx('<p>Pour donner une impression de relief, certaines images superposent un dessin rouge et un dessin cyan sur un fond blanc. On les regarde avec des lunettes : verre rouge devant l\'œil gauche, verre cyan devant l\'œil droit.</p>') + fig(lunettes, 'cou-fig'),
      parties: [
        choixCouleur('a. De quelle couleur l\'œil gauche voit-il le fond blanc ?', 1, { diag: m => (m === 7 ? 'Le verre rouge absorbe une partie de la lumière du fond.' : m === 0 ? 'Le verre rouge laisse passer une lumière.' : 'Quelles lumières le verre rouge transmet-il ?'), solution: demo(['> le fond envoie : rouge + vert + bleu', `> le verre rouge ne transmet que le ${cal('rouge')}`]), figure: aide({ E: [ET.blanche(), ET.verre(1)], fin: 'celle du fond' }).figure }),
        choixCouleur('b. De quelle couleur l\'œil gauche voit-il le disque cyan ?', 0, { diag: m => (m === 1 ? 'Le disque cyan n\'envoie pas de lumière rouge, et le verre n\'en ajoute pas.' : m === 6 ? 'Le verre rouge absorbe le vert et le bleu.' : 'Le disque envoie : vert + bleu. Que transmet le verre rouge ?'), solution: demo(['> le disque envoie : vert + bleu', '> le verre rouge absorbe les deux :', cal('noir')]), figure: aide({ E: [Object.assign(ET.lampe(6), { nom: 'le disque cyan', col: 'disque cyan' }), ET.verre(1)], fin: 'celle du disque' }).figure }),
        { type: 'choix', q: 'c. Que voit l\'œil gauche à la place de l\'étoile rouge ?', bonne: 'inv', colonne: true, options: [o('inv', 'Rien : l\'étoile a la même couleur que le fond'), o('noir', 'Une étoile noire'), o('blanc', 'Une étoile blanche')],
          indices: { noir: 'L\'étoile envoie de la lumière rouge, que le verre rouge transmet.', blanc: 'Le verre rouge ne transmet que le rouge.' }, solution: '<p>À travers le verre rouge, l\'étoile et le fond sont rouges : on ne distingue pas l\'étoile.</p>' },
        { type: 'choix', q: 'd. Et l\'œil droit, derrière le verre cyan ?', bonne: 'ok', colonne: true, options: [o('ok', 'Il voit l\'étoile en noir, mais pas le disque'), o('inv', 'Il voit le disque en noir, mais pas l\'étoile'), o('deux', 'Il voit les deux dessins')],
          indices: { inv: 'Le verre cyan transmet le vert et le bleu : que devient la lumière du disque cyan ?', deux: 'À travers le verre cyan, le fond blanc paraît cyan, comme le disque.' },
          solution: '<p>Le verre cyan absorbe le rouge : l\'étoile paraît noire. Le disque se confond avec le fond cyan.</p><p>Chaque œil voit donc un dessin différent : le cerveau reconstruit du relief.</p>' },
      ] },
  ];
  COU.EX = { EXERCICES, GROUPES_EX: G };
})();
