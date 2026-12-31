# Calcul numérique dans Éléa : import, réglages, notes, suivi

Fichiers générés par `python3 Elea27/generer.py calcul-numerique` (ne pas les modifier à la main) :

- `calcul-numerique.mbz` : le parcours à restaurer, le même pour toutes les classes ;
- `scorm/calcul-numerique.zip` : le paquet SCORM seul (mise à jour, méthode de secours).

Une seule activité « Calcul numérique » : toute l'application, sans la sauvegarde (Éléa garde la progression de l'élève d'une séance à l'autre, sur n'importe quel appareil) et avec un bouton **⛶ Plein écran** (absent sur iPhone, où Safari ne le permet pas).

## 1. Import

1. Dans Éléa, crée un nouveau parcours avec le gabarit **« parcours vide »** et donne-lui un nom.
2. Ouvre ce parcours. **Plus → Réutilisation de cours**, puis dans le menu déroulant en haut de la page (« Importation ») choisis **Restauration**.
3. Dépose `calcul-numerique.mbz` dans la zone « Fichiers », puis **Restauration**.
4. Page « Confirmer » : **Continuer** en bas de page.
5. Page « Destination » : coche **« Fusionner le cours sauvegardé avec ce cours »**, puis **Continuer**.
6. Pages « Réglages » et « Schéma » : ne change rien, **Suivant** deux fois.
7. Page « Vérification » : **Effectuer la restauration**. Si la restauration est « en attente », patiente une à deux minutes puis recharge le parcours.

## 2. Une note par famille de compétences

Une activité donne **une seule note** dans le carnet : il faut une activité par famille à noter.

1. Ouvre l'activité, puis **Entrer** : tu arrives sur « Calcul numérique : réglages » (les élèves ne voient pas cette page).
2. « Ce que tu notes » : **Puissances de 10**. Règle le reste, puis **Enregistrer pour les élèves**.
3. Dans le parcours, renomme l'activité (« Puissances de 10 »).
4. Pour la famille suivante, tout de suite ou plus tard : **duplique** l'activité, renomme la copie (« Conversions »), ouvre-la, choisis **Conversions**, enregistre.
5. Pour arrêter une note : **Paramètres → Disponibilité** de son activité, date de fin.

Pour noter deux familles ensemble (Préfixes et Conversions, par exemple) : dans la liste des familles, coche « notée » sur la ligne « Toute la famille » de chacune.

Dans l'activité « Conversions », l'élève a deux sortes de séances :

| Séance | Compétences | Réglages | Effet sur la note |
|---|---|---|---|
| **Séance notée** | seulement celles que tu notes | les tiens (nombre de questions, difficulté, aides) | oui |
| **Entraînement** | les autres compétences proposées, dont les Puissances de 10 ; avec la note des meilleures séances, toutes les proposées | 5 questions, difficulté progressive, toutes les aides, thème au choix | aucun |

Le suivi de l'élève n'est pas partagé entre les activités : dans une copie, il repart de zéro (le test de positionnement lui évite de refaire ce qu'il sait).

Ne change pas la famille notée dans une activité déjà commencée : la nouvelle note remplacerait l'ancienne.

## 3. Les réglages

Tant que rien n'est enregistré, tout est proposé et noté. Garde l'activité masquée jusque-là. **Essayer comme un élève** montre l'application avec les réglages affichés, même pas encore enregistrés. Chaque partie a un bouton « ? Aide » qui explique ce que chaque choix change pour les élèves et pour leur note.

| Famille | Compétences |
|---|---|
| Puissances de 10 | 4 |
| Écriture scientifique | 4 |
| Chiffres significatifs | 4 |
| Préfixes | 2 |
| Conversions | 10 |

| Réglage | Choix |
|---|---|
| Ce que tu notes | tout, une famille, ou à la carte (plusieurs familles, compétence par compétence) |
| Compétences | proposée ou non, notée ou non |
| Choix des compétences des séances notées | l'élève (automatique au départ), toujours automatique, imposées (toutes, à tour de rôle) |
| Questions par séance notée | 3, 5, 8 ou 10 |
| Difficulté | progressive, facile, moyenne, difficile |
| Aides pendant les séances notées | rappel, indices, exemple, solution |
| Visible | entraînement sans note, découverte, défi chrono, test de positionnement, Mon suivi, succès, fiches, visite guidée |
| Note | compétences, ou meilleures séances |
| Séances notées demandées | de 0 à 20 (au moins 1 avec la note des meilleures séances) |

**Pour un contrôle** : note « Meilleures séances », 1 séance demandée, 10 questions, compétences « Imposées », sans indices, exemple ni solution, fiches masquées. L'élève peut recommencer tant que l'activité est ouverte (autres nombres, meilleure note gardée).

**Où sont les réglages** : dans la **Description** de l'activité, sous la forme d'un code `[[reglages-appli …]]`. Tu peux écrire ton propre texte autour, mais n'efface pas le code. Il suit l'activité quand tu la dupliques ou sauvegardes le parcours. Si l'enregistrement automatique échoue, l'application te donne ce code à coller dans la description.

Dates, groupes, coefficient et note de passage se règlent comme d'habitude dans les **Paramètres** de l'activité.

## 4. Notes

Note « compétences » : moyenne, sur toutes les compétences notées, de taux de réussite × min(nombre de questions ; 4) / 4. Le taux de réussite est celui de « Mon suivi » (10 dernières questions : 1 juste du premier coup, 0,5 après une erreur, 0 solution affichée ou question passée). Une compétence jamais travaillée compte 0 ; une question juste seule compte 1/4. La meilleure note de chaque famille est gardée. Le défi chrono compte si sa compétence (« Vers ou depuis l'unité sans préfixe ») est notée.

Note « meilleures séances » : moyenne des N meilleures séances notées, N étant le nombre de séances demandées.

La note arrive dans le carnet, et l'activité est achevée, quand les séances notées demandées sont terminées (sans séance demandée : dès la première question). L'entraînement, la découverte et le test de positionnement ne comptent jamais.

## 5. Suivi du professeur : rapport « Objectifs »

Dans l'activité : **Rapports**, puis le rapport **Objectifs** (menu déroulant en haut du rapport). Coche l'option qui **affiche le score des objectifs** (« Show objective score ») : chaque objectif a alors une colonne « status » et une colonne « score ». Le rapport se télécharge en tableur (en bas de page).

| Objectif | Famille de compétences | Score |
|---|---|---|
| `C1-Puissances-de-10` | Puissances de 10 | note sur 20 (la meilleure) |
| `C2-Ecriture-scientifique` | Écriture scientifique | note sur 20 (la meilleure) |
| `C3-Chiffres-significatifs` | Chiffres significatifs | note sur 20 (la meilleure) |
| `C4-Prefixes` | Préfixes | note sur 20 (la meilleure) |
| `C5-Conversions` | Conversions | note sur 20 (la meilleure) |
| `T1-Seances-terminees` | (séances notées terminées) | nombre de séances |

Statut d'une famille : `not attempted` (aucune question, ou aucune compétence notée), `incomplete`, `passed` (toutes ses compétences notées maîtrisées en ce moment). Seules les compétences notées comptent dans ces scores. Statut des séances : `passed` quand les séances demandées sont faites.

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
| `S10-Puissances-de-10` | Puissances de 10 |
| `S11-Ecriture-scientifique` | Écriture scientifique |
| `S12-Chiffres-significatifs` | Chiffres significatifs |
| `S13-Prefixes` | Préfixes |
| `S14-Conversions` | Conversions |
| `S15-Competiteur` | Compétiteur |
| `S16-Defi-reussi` | Défi réussi |
| `S17-Fusee` | Fusée |
| `S18-Explorateur` | Explorateur |

Un objectif apparaît dans le rapport dès qu'un élève l'a transmis (après sa première question).

## 6. Vérifications (avec un compte élève de test)

- Professeur : l'activité ouvre les réglages ; après « Enregistrer », le message « ✓ Réglages enregistrés » s'affiche, et rouvrir l'activité montre les mêmes réglages.
- Élève : l'activité ouvre directement l'application, sans la page des réglages ni la sauvegarde ; « Ton travail » dit ce qui est noté.
- Un entraînement terminé ne change ni la note, ni le nombre de séances notées.
- Après les séances demandées : note dans le carnet ; rapport « Objectifs » rempli.
- « Quitter l'activité », puis revenir (ou se connecter depuis un autre appareil) : le suivi, les succès et les réglages de l'élève sont retrouvés.

## 7. Méthode de secours : paquet SCORM à la main

Mode édition activé : **Ajouter une activité ou une ressource → Paquetage SCORM**, nom « Calcul numérique », déposer `scorm/calcul-numerique.zip`, puis :

- **Apparence** : afficher le paquetage « Fenêtre courante » ; saut de la page d'accès au contenu « Toujours » ; structure du cours « Désactivé » ; navigation « Non ».
- **Note** : méthode « Note la plus haute », note maximale **20**.
- **Gestion des tentatives** : forcer une nouvelle tentative « **Non** » (l'activité garde une seule tentative, le suivi continue d'une séance à l'autre).
- **Achèvement d'activité** : « Ajouter des conditions », **Recevoir une note**.

Puis fais les réglages (§2 et §3).

## 8. Mettre à jour l'application dans Éléa

1. Refabrique : `python3 Elea27/generer.py calcul-numerique`.
2. Dans chaque activité : **Paramètres → Paquetage**, remplace le zip par `scorm/calcul-numerique.zip`, enregistre. Tes réglages, le suivi, les succès et les notes des élèves sont conservés.
