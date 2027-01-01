# Troisième audit : méthode

Même méthode que le premier audit : lire [docs/audit/METHODE.md](../audit/METHODE.md), en remplaçant partout `docs/audit/` par `docs/audit3/`.

- Commandes de suivi et de rapport précédées de `AUDIT=audit3` :

```bash
AUDIT=audit3 python3 docs/outils/audit/suivi.py
```

- **Un seul rapport**, `commun/`, pour toutes les applications ; identifiants `GE3-01`… Le moteur des pages reste dans `docs/audit/`.
- Choix collés « Audit commun : mes choix » avec des identifiants `GE3-…` : ils sont pour cet audit (`AUDIT=audit3 python3 docs/outils/audit/suivi.py choix < choix.txt`).
- Périmètre : les quatre applications jamais auditées (`titrages-1re`, `couleurs`, `images-couleurs`, `repeter-mesure`), les changements depuis le 25/12/2026 (commit `6374861`) et les contrôles automatiques sur tout le dépôt.
- `parcours/`, `programme/` et `assets/progression.js` sont seulement sur `main` : non audités.
- Exercices de Tle spé et de TSTI2D modifiés (GE3-02, GE3-06, GE3-11) : produire aussi le fichier des modifications à reporter sur les feuilles, comme `docs/corrections-papier-audit2.html`.
