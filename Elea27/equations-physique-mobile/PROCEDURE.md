# Équations en physique dans Éléa : import, réglages, suivi

Fichiers générés par `python3 Elea27/generer.py equations-physique-mobile` (ne pas les modifier à la main) :

- `equations-physique-mobile.mbz` : le parcours à restaurer, **le même pour la 2de, la 1re et la Terminale** ;
- `scorm/equations-physique-mobile.zip` : le paquet SCORM seul (mise à jour, méthode de secours).

Une seule activité « Équations en physique » : toute l'application, sans la sauvegarde (Éléa garde la progression de l'élève d'une séance à l'autre, sur n'importe quel appareil) et avec un bouton **⛶ Plein écran** (absent sur iPhone, où Safari ne le permet pas).

## 1. Import

1. Dans Éléa, crée un nouveau parcours avec le gabarit **« parcours vide »** et donne-lui un nom.
2. Ouvre ce parcours. **Plus → Réutilisation de cours**, puis dans le menu déroulant en haut de la page (« Importation ») choisis **Restauration**.
3. Dépose `equations-physique-mobile.mbz` dans la zone « Fichiers », puis **Restauration**.
4. Page « Confirmer » : **Continuer** en bas de page.
5. Page « Destination » : coche **« Fusionner le cours sauvegardé avec ce cours »**, puis **Continuer**.
6. Pages « Réglages » et « Schéma » : ne change rien, **Suivant** deux fois.
7. Page « Vérification » : **Effectuer la restauration**. Si la restauration est « en attente », patiente une à deux minutes puis recharge le parcours.

## 2. Réglages, avant de donner l'activité aux élèves

1. Ouvre l'activité, puis **Entrer** : tu arrives sur « Équations en physique : réglages ». Les élèves ne voient pas cette page.
2. Choisis le **niveau** : il coche toutes ses compétences. Ajuste le reste si besoin.
3. **Essayer comme un élève** montre l'application avec les réglages affichés, même pas encore enregistrés.
4. **Enregistrer pour les élèves**. Chaque élève les reçoit à sa prochaine ouverture de l'activité.

Chaque partie a un bouton « ? Aide » : il explique ce que chaque choix change pour les élèves et pour leur note, avec un calcul d'après tes réglages (nombre minimal de séances pour atteindre 20, points perdus par erreur…).

Tant que rien n'est enregistré, les élèves ont les réglages par défaut (niveau 2de). Garde l'activité masquée jusque-là.

| Niveau | Compétences | Par famille |
|---|---|---|
| 2de | 15 | Produits et quotients (4) · Termes additifs (4) · Fonctions réciproques (4) · Combiner des équations (3) |
| 1re | 22 | Produits et quotients (4) · Termes additifs (4) · Fonctions réciproques (7) · Combiner des équations (7) |
| Terminale | 24 | Produits et quotients (4) · Termes additifs (4) · Fonctions réciproques (8) · Combiner des équations (8) |

| Réglage | Choix |
|---|---|
| Niveau | 2de, 1re, Terminale ; l'élève peut ou non changer de classe |
| Compétences | proposée ou non, notée ou non, une par une ou par famille ; ajout possible d'une classe suivante |
| Choix des compétences des séances | l'élève (automatique au départ), toujours automatique, imposées (toutes, à tour de rôle) |
| Questions par séance | 3, 5, 8 ou 10 |
| Difficulté | progressive, facile, moyenne, difficile |
| Aides pendant les séances | rappel, indices, exemple, solution |
| Visible | Découverte des méthodes, Mon suivi, succès, fiches, version papier, visite guidée |
| Note | compétences, ou meilleures séances |
| Séances demandées | de 0 à 20 (au moins 1 avec la note des meilleures séances) |

**Autre groupe ou autre niveau** : duplique l'activité dans Éléa, ouvre la copie et change ses réglages. Dates, groupes, coefficient et note de passage se règlent comme d'habitude dans les **Paramètres** de l'activité.

**Où sont les réglages** : dans la **Description** de l'activité, sous la forme d'un code `[[reglages-appli …]]`. Tu peux écrire ton propre texte autour, mais n'efface pas le code. Il suit l'activité quand tu la dupliques ou sauvegardes le parcours. Si l'enregistrement automatique échoue, l'application te donne ce code à coller dans la description.

**Changer les réglages en cours de route** : la progression des élèves est gardée. Si tu changes les compétences notées, la note est recalculée quand l'élève rouvre l'activité, et elle peut baisser.

## 3. Notes

Note « compétences » :

- **Note d'une famille** (sur 20) : moyenne, sur ses compétences notées, de taux de réussite × min(nombre de questions ; 4) / 4. Le taux de réussite est celui de « Mon suivi » (10 dernières questions : 1 juste du premier coup, 0,5 après une erreur, 0 solution affichée ou question passée). Une compétence jamais travaillée compte 0 ; une question juste seule compte 1/4. La meilleure note est gardée.
- **Note de l'activité** : moyenne des familles qui ont des compétences notées.

Note « meilleures séances » : moyenne des N meilleures séances, N étant le nombre de séances demandées. Toutes les séances à l'écran comptent, quelles que soient leurs compétences : pour les fixer, choisis « Automatique » ou « Imposées ». La version papier n'est pas notée.

La note arrive dans le carnet, et l'activité est achevée, quand les séances demandées sont terminées (sans séance demandée : dès la première question).

## 4. Suivi du professeur : rapport « Objectifs »

Dans l'activité : **Rapports**, puis le rapport **Objectifs** (menu déroulant en haut du rapport). Coche l'option qui **affiche le score des objectifs** (« Show objective score ») : chaque objectif a alors une colonne « status » et une colonne « score ». Le rapport se télécharge en tableur (en bas de page).

| Objectif | Famille de compétences | Score |
|---|---|---|
| `C1-Produits-et-quotients` | Produits et quotients | note sur 20 (la meilleure) |
| `C2-Termes-additifs` | Termes additifs | note sur 20 (la meilleure) |
| `C3-Fonctions-reciproques` | Fonctions réciproques | note sur 20 (la meilleure) |
| `C4-Combiner-des-equations` | Combiner des équations | note sur 20 (la meilleure) |
| `T1-Seances-terminees` | (séances terminées) | nombre de séances |

Statut d'une famille : `not attempted` (aucune question, ou aucune compétence notée), `incomplete`, `passed` (toutes ses compétences notées maîtrisées en ce moment). Avec la note des meilleures séances, les familles portent sur les compétences proposées. Statut des séances : `passed` quand les séances demandées sont faites.

Succès (sans note) : score = niveau atteint, **0** aucun, **1** bronze, **2** argent, **3** or, **4** platine. Statut : `not attempted` (aucun niveau), `incomplete`, `passed` (platine).

| Objectif | Succès |
|---|---|
| `S01-Regulier` | Régulier |
| `S02-Assidu` | Assidu |
| `S03-Infatigable` | Infatigable |
| `S04-Sans-faute` | Sans faute |
| `S05-Inarretable` | Inarrêtable |
| `S06-Autonome` | Autonome |
| `S07-Tenace` | Tenace |
| `S08-Haut-niveau` | Haut niveau |
| `S09-Maitrise` | Maîtrise |
| `S10-Le-defi-d-Isaac` | Le défi d’Isaac |
| `S11-Produits-et-quotients` | Produits et quotients |
| `S12-Termes-additifs` | Termes additifs |
| `S13-Fonctions-reciproques` | Fonctions réciproques |
| `S14-Combiner-des-equations` | Combiner des équations |
| `S15-Explorateur` | Explorateur |
| `S16-Papier-crayon` | Papier-crayon |
| `S17-Hors-ecran` | Hors écran |
| `S18-Copie-propre` | Copie propre |

Un objectif apparaît dans le rapport dès qu'un élève l'a transmis (après sa première question).

## 5. Vérifications (avec un compte élève de test)

- Professeur : l'activité ouvre les réglages ; après « Enregistrer », le message « ✓ Réglages enregistrés » s'affiche, et rouvrir l'activité montre les mêmes réglages.
- Élève : l'activité ouvre directement l'application, au niveau choisi, sans la page des réglages ni la sauvegarde.
- Les pages s'enchaînent dans l'activité ; ⛶ Plein écran : toute l'application occupe l'écran ; le même bouton (ou Échap) en sort.
- Après les séances demandées : note dans le carnet ; rapport « Objectifs » rempli.
- « Quitter l'activité », puis revenir (ou se connecter depuis un autre appareil) : le suivi, les succès et les réglages de l'élève sont retrouvés.

## 6. Méthode de secours : paquet SCORM à la main

Mode édition activé : **Ajouter une activité ou une ressource → Paquetage SCORM**, nom « Équations en physique », déposer `scorm/equations-physique-mobile.zip`, puis :

- **Apparence** : afficher le paquetage « Fenêtre courante » ; saut de la page d'accès au contenu « Toujours » ; structure du cours « Désactivé » ; navigation « Non ».
- **Note** : méthode « Note la plus haute », note maximale **20**.
- **Gestion des tentatives** : forcer une nouvelle tentative « **Non** » (l'activité garde une seule tentative, le suivi continue d'une séance à l'autre).
- **Achèvement d'activité** : « Ajouter des conditions », **Recevoir une note**.

Puis fais les réglages (§2).

## 7. Mettre à jour l'application dans Éléa

1. Refabrique : `python3 Elea27/generer.py equations-physique-mobile`.
2. Dans l'activité : **Paramètres → Paquetage**, remplace le zip par `scorm/equations-physique-mobile.zip`, enregistre. Tes réglages, le suivi, les succès et les notes des élèves sont conservés.

Une activité restaurée avec l'ancienne version (un parcours par classe) ne se met pas à jour ainsi : restaure le nouveau parcours.
