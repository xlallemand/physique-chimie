# Parcours de travail par chapitre

Une page par chapitre (`spe-14.html`), un fichier de données par chapitre (`donnees/spe-14.js`), un moteur et des styles communs (`parcours.js`, `parcours.css`). Le lien se trouve sous le titre du chapitre, dans la progression du portail.

## Changer les exercices

Tle spé, chapitres 1 à 10 : feuille reprise dans l'application du chapitre (listée dans `docs/competences-tspe/feuilles.txt`), avec les mêmes numéros. Pour un numéro comme « 1 bis », écrire le repère en quatrième élément (voir `donnees/spe-08.js`). À partir du chapitre 11 : feuilles les plus récentes, `Exercices-TSpe4` du dépôt Cours-TSpe ; le fichier de données porte alors `feuille: 'Exercices-TSpe4'` à côté de `exercices`. Tle STI2D (`sti-NN`) : feuilles progressives, `TSTI2D/Exercices-progressifs` du dépôt cours-tsti2d, listées dans `docs/competences-sti2d/feuilles.txt`. Tout est dans `donnees/<chapitre>.js`, liste `EXERCICES`, dans l'ordre de la feuille.

- Le numéro affiché est la place dans la liste. Un exercice ajouté, retiré ou déplacé dans la feuille se change de la même façon dans la liste : tous les numéros suivent.
- Les compétences citent un exercice par son nom court : `ex: ['decharge:questions 1 et 2']`. Dans une question ou une réponse, `{defibrillateur}` écrit « exercice 21 ».
- **Ne jamais retirer une compétence du bac faute d'exercice** : écrire `ex: []`, elle reste affichée et l'élève est envoyé vers la question et la page du site.
- Une compétence sans rien sur papier mais traitée dans une application a un champ `site: { titre, dossier, pages: [[page, lien, précision]] }` : ses pages remplacent le cadre « Sur papier » (voir `donnees/sti-00.js`).
- Un sujet hors numérotation (sujet de bac de l'application) a un quatrième élément, écrit à la place du numéro.
- Un exercice qui n'est pas dans la feuille peut porter ses PDF en cinquième élément : `['piscine', 'Le pH d\'une piscine', '', 'Sujet type bac 1', { enonce: 'feuilles/….pdf', correction: 'feuilles/….pdf' }]` (chemins depuis `parcours/`). Les liens « Énoncé (PDF) » et « Correction (PDF) » s'affichent à côté de l'exercice.
- Contrôle : `python3 applications/parcours/verifier.py CHEMIN/Cours-TSpe` compare les listes avec la feuille suivie et signale les compétences du bac absentes, les PDF absents, les noms inconnus, les exercices jamais utilisés, les pages absentes et les prérequis mal placés.

- Chapitre avec des PDF (`pdf` et `pdfCorrection` dans `competences.js`, toute la STI2D) : les liens de téléchargement de l'énoncé et de la correction s'affichent seuls en haut de la feuille de route, de la séance du guide et du programme à suivre.
- Page des compétences transversales (`sti-00`, `numero: 0`) : elle n'a pas de feuille à elle, ses exercices sont pris dans les feuilles des chapitres, avec leurs PDF. `ex('parachute', 'Descente en parachute', 6, 9)` désigne le chapitre 6, exercice 9 ; `verifier.py` compare le titre et le numéro avec `feuilles.txt`.

## Changer le classement, l'ordre ou les durées

**Le classement suit les niveaux de `docs/competences-tspe/`, ou de `docs/competences-sti2d/` en STI2D** (niveau 1 : à savoir, 2 : à savoir faire, 3 : réussir au bac, 4 : aller plus loin). Changer un niveau là-bas change le parcours, sans toucher aux fichiers d'ici. Ce qu'il faut savoir avant une compétence monte au moins à son palier, même si son propre niveau est plus bas.

La page de modification `docs/competences-tspe/index.html` (fichier `reglages.js`) agit aussi sur le parcours : niveau, énoncé, exercices, compétence retirée ou ajoutée. Une compétence ajoutée n'a ni pages de cours ni question « Vérifie-toi » tant qu'on ne l'écrit pas dans `donnees/`.

Dans la liste `COMPETENCES` de `donnees/<chapitre>.js` :

- `palier` (0 à 3) : pour les compétences sans `ref` ; avec un `ref`, ajouter `force: true` pour l'imposer ;
- l'ordre de la liste est l'ordre de travail à l'intérieur d'un palier ;
- `min` : durée en minutes (estimation) ;
- `pq` : l'explication donnée après le tri. Si le niveau change, une explication générale la remplace jusqu'à ce que `pq` et `palier` soient mis à jour.

Les `id` ne changent jamais : le suivi de l'élève y est attaché.

## Règles d'écriture

- La fréquence au bac n'est jamais visible d'emblée : un clic par compétence. Elle vient de `docs/competences-tspe/competences.js` (numéro `ref`), jamais recopiée ici.
- Elle s'affiche en 4 pastilles, sans nombre de sujets, avec les années comptées (lues dans les données). Seuils et mots : `FREQ` et `FREQ_MOTS` dans `parcours.js` (moins de 5 % des sujets : 1 pastille, puis 5, 10 et 20 %).
- Un nom de compétence, une question, un titre d'exercice affiché ou une explication ne montre jamais la formule à connaître : écrire « expression de … en fonction de … ».
- Le cours et les exercices papier d'abord, une page du site en complément.

Aides d'écriture (`PARCOURS`) : `n` (ne se coupe pas), `l` (un calcul par ligne), `fr` (fraction), `nuc('14', '6', 'C')` (symbole d'un noyau), `vec('F')` (nom d'un vecteur, avec sa flèche), `rac('2 × g × h')` (racine carrée).

## Ajouter un chapitre

1. Copier `spe-14.html` et `donnees/spe-14.js` (`spe-NN`, `sti-NN`), adapter le titre, `data-matiere`, les scripts chargés (en STI2D : `docs/competences-sti2d/`, copier plutôt `sti-01.html`), `numero` et `cle` (`<dossier de l'application>-parcours`).
2. Dans `index.html` (racine), ajouter `parcours: 'spe-NN'` au chapitre de `PROGRESSIONS`.
3. Lancer `verifier.py`, puis `docs/outils/typo.py --corriger parcours --egal`.
