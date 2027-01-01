/* ============================================================
   Exercices du module 3 (application « Titrage », première) : format de assets/exercices-feuille.js.
   1 à 3 : un titrage d'oxydoréduction en entier (schéma, équation, changement de couleur, relation,
           concentration inconnue) ; dans l'exercice 1, la relation à l'équivalence est démontrée.
   4 : question complexe, préparée comme en terminale (exercice 9 de « Titrages ») : aspirine 500 ou 1000 ?
       Données de cet exercice, réaction fournie, pas d'incertitudes.
   ============================================================ */
(function () {
  'use strict';
  const TI = window.TI, T1 = window.T1;
  const { fr, fmt, cs, sci, demo, NB, MOLL, GL, esp, equation, o } = TI;

  // titrage complet : valeurs et mise en situation
  const titrage = (k, v, debut) => {
    const S = T1.construire(T1.modele(k), Object.assign({ cs: 3 }, v));
    S.enonce = debut + S.enonce.slice(S.enonce.indexOf(' On la titre'));
    return S;
  };
  const S1 = titrage('mn-fer', { c: 2.00e-2, V: 11.3, VB: 20.0 }, `Un produit anti-mousse pour pelouse contient des ions fer(II). On prélève à la pipette jaugée {bec.V} de ce produit dilué, assimilé à une solution de ${esp('sulfate de fer(II)')} de concentration {bec.c}.`);
  const S2 = titrage('thio-diiode', { c: 1.00e-2, V: 15.6, VB: 20.0 }, `Un antiseptique contient du ${esp('diiode')}. On le dilue, puis on prélève à la pipette jaugée {bec.V} de la solution obtenue, de concentration {bec.c} en diiode.`);
  const S3 = titrage('diiode-so2', { c: 2.50e-3, V: 13.6, VB: 20.0 }, `Le ${esp('dioxyde de soufre')} protège le vin de l'oxydation. On prélève à la pipette jaugée {bec.V} d'un vin blanc, de concentration {bec.c} en dioxyde de soufre.`);
  // aspirine : mêmes données que l'exercice 9 de terminale
  const S4 = TI.SITUATIONS.find(s => s.id === '9'), cA = 1.00e-2 * 10.7 / 10.0, M = 180, cm = cA * M, m = cm * .5000;

  // chaque question garde sa correction détaillée (celle de la partie, écrite « solution » dans les fabriques de série)
  const parties = (S, etapes) => T1.parties(S, etapes, { serie: true }).map(p => Object.assign({}, p, { correction: p.correction || p.solution }));
  const contexte = (S, fin) => T1.texte(S).replace('<p>', '<p class="er-contexte">') + `<p class="er-contexte">${fin}</p>`;

  const REFLEXE = 'Calcule d\'abord la <b>concentration inconnue</b> (schéma, puis relation à l\'équivalence), avant même de chercher comment répondre à la question.';
  // feuille et crayon (dessin de l'encadré « sur papier »)
  const PAPIER = '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 4H8a2 2 0 0 0-2 2v22a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V18"/><path d="M11 12h7M11 18h4M11 24h9"/><path d="M29 5l2.5 2.5L20 19l-3.5 1 1-3.5z"/></svg>';

  const EXERCICES = [
    { id: '1', groupe: 'complets', titre: 'Les ions fer(II) d\'un anti-mousse', desc: 'Titrage par le permanganate ; la relation à l\'équivalence est à démontrer.',
      contexte: contexte(S1, 'Détermine la concentration c<sub>2</sub> en ions fer(II) de ce produit dilué.'),
      parties: () => parties(S1, ['schema', 'equation', 'couleur', 'etablir', 'isoler', 'valeur']) },
    { id: '2', groupe: 'complets', titre: 'Le diiode d\'un antiseptique', desc: 'Titrage par les ions thiosulfate, avec de l\'empois d\'amidon.',
      contexte: contexte(S2, 'Détermine la concentration c<sub>2</sub> en diiode de la solution diluée.'),
      parties: () => parties(S2, ['schema', 'equation', 'couleur', 'phrase', 'relation', 'cv', 'isoler', 'valeur']) },
    { id: '3', groupe: 'complets', titre: 'Le dioxyde de soufre d\'un vin blanc', desc: 'Titrage par le diiode, avec de l\'empois d\'amidon.',
      contexte: contexte(S3, 'Détermine la concentration c<sub>2</sub> en dioxyde de soufre de ce vin.'),
      parties: () => parties(S3, ['schema', 'equation', 'couleur', 'phrase', 'relation', 'cv', 'isoler', 'valeur']) },
    { id: '4', groupe: 'complexe', titre: 'Aspirine 500 ou 1000 ?', desc: 'Question complexe : un titrage pour identifier un sachet d\'aspirine.',
      contexte: `<p class="er-contexte">Un sachet d'aspirine a perdu son étiquette : on ne sait plus s'il s'agit d'aspirine <b>500</b> ou d'aspirine <b>1000</b> (masse d'aspirine dans le sachet, en mg).</p>
        <p class="er-contexte">On dissout tout le contenu du sachet dans une fiole jaugée de 500,0 mL : on obtient la solution S. On prélève V<sub>A</sub> = 10,0 mL de S, qu'on titre par une solution d'${esp('hydroxyde de sodium')} de concentration c<sub>B</sub> = 1,00 × 10<sup>−2</sup> ${MOLL}, en présence de phénolphtaléine. Le volume versé à l'équivalence est V<sub>E</sub> = 10,7 mL.</p>
        <p class="er-contexte">Réaction de titrage (l'aspirine est notée HA) : ${equation(S4.r, S4.p)}<br>Masse molaire de l'aspirine : M = 180 g·mol<sup>−1</sup>.</p>
        <div class="callout t1-papier">${PAPIER}<p><b>Question complexe : cherche d'abord sur papier.</b> Prends une feuille et rédige toute la résolution, sans regarder les aides. Écris ensuite ton résultat ici. Si tu es bloqué, « Je ne sais pas par où commencer » te donne le réflexe à avoir, puis les étapes.</p></div>`,
      parties: () => [
        T1.complexe({ q: 'Quelle masse m d\'aspirine le sachet contient-il ?', label: 'm =', unite: 'g', valeur: m, rel: .02, affiche: cs(m, 3), reflexe: REFLEXE,
          etapes: () => parties(S4, ['schema', 'relation', 'cv', 'valeur', 'masse']),
          diag: v => (TI.proche(v, m * 1000, .03) ? `La réponse est attendue en g : 1 g = 1${NB}000 mg.`
            : TI.proche(v, m / 50, .03) ? 'C\'est la masse dans les 10,0 mL prélevés : l\'aspirine du sachet est dans toute la fiole (500,0 mL).'
            : TI.proche(v, cm, .03) ? 'C\'est la masse dans 1 L de solution S : la fiole ne contient que 500,0 mL.'
            : TI.proche(v, cA * .5, .03) ? 'C\'est une quantité de matière : multiplie par M.'
            : TI.proche(v, cA, .03) ? 'C\'est la concentration c<sub>A</sub> : bon début. Cherche maintenant la masse dans toute la fiole.' : null),
          correction: demo(['> la concentration d\'abord ; à l\'équivalence, les réactifs ont été introduits dans les proportions stœchiométriques :', `${fr(`c<sub>B</sub>${NB}×${NB}V<sub>E</sub>`, '1')} = ${fr(`c<sub>A</sub>${NB}×${NB}V<sub>A</sub>`, '1')}`,
            `⟺ c<sub>A</sub> = ${fr(`c<sub>B</sub>${NB}×${NB}V<sub>E</sub>`, 'V<sub>A</sub>')}`, `= ${fr('1,00 × 10<sup>−2</sup> × 10,7', '10,0')}`, `= ${sci(cA, 3)} ${MOLL}`,
            '> ensuite, la concentration en masse :', `c<sub>m</sub> = c<sub>A</sub>${NB}×${NB}M`, `= ${sci(cA, 3)} × 180`, `≈ ${fmt(cm, 3)} ${GL}`,
            '> enfin, la masse dans toute la fiole :', `m = c<sub>m</sub>${NB}×${NB}V<sub>fiole</sub>`, `= ${fmt(cm, 3)} × 0,5000`, `≈ <span class="c">${cs(m, 3)} g</span>`]) }),
        { type: 'choix', q: 'S\'agit-il d\'un sachet d\'aspirine 500 ou d\'aspirine 1000 ?', options: [o('500', 'aspirine 500'), o('1000', 'aspirine 1000')], bonne: '1000', melanger: false,
          indices: { 500: `Convertis la masse trouvée en mg (1 g = 1${NB}000 mg), puis compare-la à 500 mg et à 1${NB}000 mg.` },
          correction: demo([`m ≈ ${cs(m, 3)} g`, `= ${Math.round(m * 1000)} mg`, `> c'est proche de 1${NB}000 mg, et très loin de 500 mg : <span class="c">aspirine 1000</span>`]) },
      ] },
  ];
  const GROUPES_EX = [
    { id: 'complets', titre: 'Titrages complets, du schéma à la concentration' },
    { id: 'complexe', titre: 'Question complexe' },
  ];
  Object.assign(TI, { EXERCICES, GROUPES_EX });
})();
