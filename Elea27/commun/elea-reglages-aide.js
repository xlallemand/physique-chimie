/* ============================================================
   Aide du panneau « Réglages du professeur » (elea/elea-reglages.js) :
   conséquences de chaque réglage pour les élèves et pour la note.

   Ajouté dans les paquets fabriqués pour Éléa (Elea27/outil/mobile.py),
   chargé avant elea-reglages.js. Chaque partie du panneau a un bouton
   « ? Aide » qui déplie son texte.

   REG_AIDE[partie](o, x) → [{ titre (facultatif), lignes: [[réglage, conséquence], …] }, …]
     o : réglages affichés (l'aide est refaite à chaque changement)
     x : { classes: [{ nom, nb }] compétences par niveau, familles: nombre de familles qui ont des compétences notées }

   Un réglage qui change d'effet dans l'application : corriger aussi son aide ici.
   ============================================================ */
(function () {
  'use strict';

  const PLEINE = window.ELEA_CONFIG.pleine || 4;                  // questions justes pour qu'une compétence rapporte tous ses points
  const pl = (n, mot) => n + ' ' + mot + (n > 1 ? 's' : '');
  const virg = n => String(Math.round(n * 10) / 10).replace('.', ',');
  const toi = t => ['Avec tes réglages', t];                      // conséquence chiffrée des réglages affichés

  window.REG_AIDE = {
    general: () => [{ lignes: [
      ['Enregistrer', 'Rien ne change pour les élèves tant que tu n’as pas enregistré. Ensuite, chaque élève reçoit les réglages à sa prochaine ouverture de l’activité. S’il est en train de travailler, il garde les anciens jusque-là.'],
      ['Essayer comme un élève', 'Montre l’application avec les réglages affichés, même pas encore enregistrés. Aucun effet sur les élèves.'],
      ['Changer en cours de route', 'Les élèves gardent leur progression. Leur note est recalculée quand ils rouvrent l’activité. Elle peut baisser si tu changes les compétences notées ou la façon de noter.'],
      ['Dupliquer l’activité', 'La copie garde les réglages, mais les élèves y repartent de zéro.'],
      ['Code dans la description', 'Tes réglages sont écrits dans la description de l’activité, entre doubles crochets. Si tu effaces ce code, les nouveaux élèves ont les réglages par défaut.'],
    ] }],

    niveau: (o, x) => [{ lignes: [
      ['Choisir un niveau', 'Il contient aussi les compétences des classes précédentes : ' + x.classes.map(c => c.nb + ' en ' + c.nom).join(', ') + '. Plus il y en a de notées, plus il faut travailler pour avoir la même note.'],
      ['Changer de niveau', 'Tes choix de compétences faits une par une sont perdus : commence par le niveau. Tous les élèves passent dans cette classe, même ceux qui en avaient choisi une autre.'],
      ['Laisser l’élève changer', o.note === 'comp' ? 'Classe suivante : il travaille des compétences en plus, qui ne comptent pas dans sa note. Classe précédente : il ne voit plus les compétences au-dessus de cette classe, mais celles que tu notes comptent toujours, 0 si elles n’ont jamais été travaillées.'
        : 'Toutes ses séances comptent, quelle que soit la classe : il peut choisir une classe précédente pour avoir des questions plus simples.'],
      ['Ne pas le laisser changer', 'Tous les élèves restent dans la classe choisie ici.'],
    ] }],

    competences: (o, x) => {
      const n = o.notees.length, L = [
        ['Proposée', 'Elle peut tomber dans les séances et apparaît dans Mon suivi et dans les fiches.'],
        ['Pas proposée', 'L’élève ne la voit plus, sauf dans la Découverte des méthodes. Si elle servait de prérequis, l’élève passe à la suivante sans l’avoir travaillée.'],
      ];
      if (o.note === 'comp') {
        L.push(['Notée', 'Elle compte 0 tant que l’élève ne l’a pas travaillée. Il faut ' + PLEINE + ' questions sans erreur pour avoir tous ses points.'],
          ['Proposée, pas notée', 'L’élève la travaille sans effet sur sa note, mais elle prend des questions dans ses séances. Mon suivi signale alors les compétences notées.'],
          ['Poids de chacune', 'Les familles comptent autant l’une que l’autre. Une compétence notée seule dans sa famille pèse donc autant qu’une famille entière.']);
        if (n) L.push(toi('<b>' + pl(n, 'compétence') + (n > 1 ? ' notées' : ' notée') + (x.familles > 1 ? ' dans ' + x.familles + ' familles' : '') + '</b>. Pour atteindre 20, un élève doit réussir au moins ' + n * PLEINE + ' questions, soit <b>' + pl(Math.ceil(n * PLEINE / o.nb), 'séance') + ' au minimum</b>.'));
      } else L.push(['Effet sur la note', 'Aucun compte par compétence : avec la note « Meilleures séances », seuls les résultats des séances comptent.']);
      return [{ lignes: L }];
    },

    seances: o => {
      const n = o.comps.length, tours = Math.ceil(n / o.nb);
      return [
        { titre: 'Qui choisit les compétences', lignes: [
          ['L’élève', 'Il peut ne travailler que ce qu’il sait déjà faire. ' + (o.note === 'comp' ? 'Les compétences notées qu’il évite comptent alors 0.' : 'Avec la note « Meilleures séances », rien ne l’en empêche.')],
          ['Automatique', 'Chacun avance à son rythme : les élèves ne travaillent pas tous la même chose. Une compétence s’ouvre quand ses prérequis sont maîtrisés : un élève en difficulté peut ne jamais atteindre les dernières' + (o.note === 'comp' ? ', qui comptent 0 si tu les notes.' : '.')],
          ['Imposées', 'Le même travail pour tous, pratique après un cours ou pour une évaluation. L’application ne s’adapte plus : un élève peut tomber sur une compétence dont il n’a pas les bases, et ce qu’il a raté n’est pas repris en priorité.'],
        ].concat(n && o.choix === 'impose' ? [toi(tours > 1 ? 'Il faut <b>' + tours + ' séances</b> pour travailler une fois les ' + n + ' compétences proposées.' : n > 1 ? 'Chaque séance fait travailler les ' + n + ' compétences proposées.' : 'Toutes les questions portent sur la même compétence.')] : []) },
        { titre: 'Questions par séance', lignes: [
          ['Peu', 'Séance courte, mais une seule erreur coûte cher. Il faut plus de séances pour faire le tour des compétences.'],
          ['Beaucoup', 'Note de séance plus fiable, mais séance plus longue. Une séance quittée avant la fin est à refaire et ne compte pas dans les séances terminées ; les réponses déjà données restent dans le suivi.'],
          toi('Une séance de ' + o.nb + ' questions : une question réussie après une erreur fait perdre environ <b>' + virg(10 / o.nb) + ' point' + (10 / o.nb >= 2 ? 's' : '') + ' sur 20</b>, une question ratée environ ' + virg(20 / o.nb) + '.'),
        ] },
        { titre: 'Difficulté', lignes: [
          ['Progressive', 'L’élève commence par des questions faciles, puis elles se corsent quand il réussit : chacun a des questions à sa portée.'],
          ['Facile', 'Notes plus hautes, mais l’élève n’est pas préparé aux questions plus dures.'],
          ['Moyenne ou difficile', 'Un élève fragile peut être bloqué dès la première question : laisse-lui des aides.'],
          ['Effet sur la note', 'La difficulté ne rapporte rien de plus : une question facile réussie vaut autant qu’une difficile.'],
        ] },
        { titre: 'Aides', lignes: [
          ['Rappel, indices, exemple', 'Ils ne font perdre aucun point. Les indices donnent toutes les étapes l’une après l’autre : pour évaluer, décoche-les.'],
          ['Sans rappel', 'La même règle reste dans les fiches : masque-les aussi (partie 4) si tu ne veux pas que l’élève la consulte.'],
          ['Solution', 'Elle coûte tous les points de la question, mais l’élève voit la méthode complète. Sans elle, un élève bloqué peut seulement passer, sans savoir comment faire.'],
          ['Découverte des méthodes', 'Elle garde toutes ses aides, quel que soit ton choix ici.'],
        ] },
      ];
    },

    visible: o => [{ lignes: [
      ['Découverte des méthodes', 'Elle n’est pas notée et ne compte pas comme une séance. Tous les élèves y voient les mêmes équations, même celles de compétences que tu ne proposes pas. Masque-la si tu as déjà vu les méthodes en classe.'],
      ['Mon suivi', 'Masqué, l’élève ne sait plus ce qu’il maîtrise' + (o.note === 'comp' ? ' ni quelles compétences sont notées' : '') + ', et les succès disparaissent aussi. Toi, tu gardes le rapport « Objectifs ».'],
      ['Succès', 'Aucun effet sur la note. Masqués, ils continuent d’être comptés : l’élève les retrouve si tu les remets.'],
      ['Fiches des compétences', 'Masquées, tous les liens vers les fiches disparaissent. Le rappel, s’il est autorisé, reste disponible pendant les questions.'],
      ['Version papier', 'Elle ne compte ni dans la note, ni dans le suivi, ni dans les séances terminées (seulement pour ses propres succès). Masque-la si tu veux que tout le travail soit compté.'],
      ['Visite guidée', 'Elle montre comment déplacer les grandeurs. Garde-la si tes élèves n’ont jamais utilisé l’application.'],
    ] }],

    note: o => [{ lignes: [
      ['Compétences', 'Mesure ce que l’élève sait faire. Elle part de presque 0 et monte de séance en séance : une note basse au début est normale. La meilleure est gardée, donc continuer ne fait jamais baisser la note.'],
      ['Meilleures séances', 'Bonne note plus vite atteinte, et l’élève peut recommencer autant qu’il veut. Elle ne dit pas ce qu’il maîtrise. Pour que tous soient notés sur le même travail, choisis des compétences « Imposées ».'],
      ['Séances demandées', 'Avant de les avoir toutes terminées, l’élève n’a pas de note (case vide, pas 0) et l’activité n’est pas achevée. L’application lui affiche son compteur.'],
      ['Aucune séance demandée', 'Possible avec la note « Compétences » seulement. La note arrive dès la première question, donc très basse, et une seule question suffit pour que l’activité soit achevée.'],
      ['En demander plus ensuite', 'Un élève qui a déjà une note la garde. Elle change de nouveau quand il a atteint le nouveau nombre.'],
    ].concat(o.note === 'comp' && !o.seances ? [toi('Aucune séance demandée : si tu veux une note qui reflète un vrai travail, demandes-en au moins quelques-unes.')] : []) }],
  };
})();
