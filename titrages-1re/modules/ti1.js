/* ============================================================
   Application « Titrage » (Première spécialité).

   Le moteur (nombres, questions, séries, écritures, schéma du titrage) est celui de
   « Titrages » de terminale, objet TI : ../../titrages/modules/ti.js, sim.js, atelier.js, graphes.js.
   Ce fichier, chargé juste après ti.js et avant atelier.js :
     - donne à l'application son propre plan (SOM.init remplace celui de la terminale) ;
     - écrit toutes les formules dans les énoncés : en première, aucune espèce acide ou basique
       n'est à connaître, et les réactions autres que l'oxydoréduction sont données.
   Outils propres à la première (relation à établir, équation d'oxydoréduction, situations) :
     outils1.js (objet T1).
   ============================================================ */
(function () {
  'use strict';
  const TI = window.TI;

  // aucune formule à deviner : elle est écrite à côté du nom (voir TI.esp)
  Object.keys(TI.ESPECES).forEach(k => { TI.ESPECES[k].connaitre = false; });
  TI.ESPECES['dioxyde de soufre'] = { f: TI.F('SO2') };
  TI.ESPECES['acide oxalique'] = { f: TI.F('H2C2O4') };

  const PLAN = [
    { n: 1, titre: 'Schéma et équation du titrage', desc: 'À savoir faire : établir la relation à l\'équivalence à partir de la réaction de titrage ; aussi : schéma du titrage, réaction d\'oxydoréduction, concentration inconnue', fiche: 'fiche_1',
      sousModules: true,
      parties: [
        { nom: 'Principe du titrage', slug: 'principe', cours: 'module_1a_cours', noms: { cours: 'Cours : principe du titrage et équivalence' } },
        { nom: 'Réaction de titrage', slug: 'reaction', cours: 'module_1b_cours', noms: { cours: 'Cours : écrire la réaction de titrage' } },
        { nom: 'Atelier', simulation: 'module_1_simulation', noms: { simulation: 'Atelier : schéma du titrage' } },
        { nom: 'Schéma et équation du titrage', questions: 'module_1_questions' }] },
    { n: 2, titre: 'Repérer l\'équivalence', desc: 'À savoir faire : prévoir et expliquer le changement de couleur à l\'équivalence (espèce colorée, empois d\'amidon, indicateur coloré)', fiche: 'fiche_2',
      sousModules: true,
      parties: [
        { nom: 'Titrage colorimétrique', slug: 'couleur', cours: 'module_2_cours', noms: { cours: 'Cours : titrage colorimétrique' } },
        { nom: 'Simulateur', simulation: 'module_2_simulation', noms: { simulation: 'Simulateur : titrages colorimétriques' } },
        { nom: 'Repérer l\'équivalence', questions: 'module_2_questions' }] },
    { n: 3, titre: 'Exercices', desc: 'Trois titrages complets, du schéma à la concentration inconnue, puis une question complexe : aspirine 500 ou 1000 ?', exercices: 'module_3', exNom: 'Exercices 1 à 4', nbEx: 4 },
  ];
  window.SOM.init({ nom: 'Titrage', id: 'titrages-1re', cleEx: 'titrages-1re-exercices', plan: PLAN });

  Object.assign(TI, { PLAN, menu: cle => window.SOM.menu(cle), accueil: zone => window.SOM.accueil(zone) });
})();
