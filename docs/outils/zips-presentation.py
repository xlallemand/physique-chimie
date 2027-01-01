#!/usr/bin/env python3
"""
Zips des applications présentées, à télécharger depuis applications/presentation/ (fenêtre « Télécharger une application »).

Usage (depuis la racine du dépôt) : python3 docs/outils/zips-presentation.py
À relancer après toute modification d'une application de la liste APPLIS (ou de assets/) : les zips sont des copies.
Le script met aussi à jour les tailles affichées dans cette fenêtre (<em data-zip="…">).

Contenu d'un zip : index.html (ouvre l'application), applications/ (l'application et les fichiers communs
qu'elle charge, mêmes chemins que dans le dépôt), ressources/ (police et Tailwind, pour fonctionner sans réseau).
La collecte des fichiers est celle des paquets Éléa (Elea27/outil/paquet.py), sans le pont SCORM.
Les liens vers une application absente du zip mènent au site en ligne.
"""
import html
import pathlib
import re
import sys

DEPOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(DEPOT / 'Elea27'))
sys.dont_write_bytecode = True
from outil import paquet                                    # noqa: E402

SITE = 'https://xlallemand.github.io/physique-chimie/'
PRESENTATION = DEPOT / 'applications/presentation'
SIMULATEUR = ['repeter-mesure']                             # ouvert depuis les applications d'incertitudes
# dossier : (titre, applications ajoutées au zip)
APPLIS = {
    'calcul-numerique': ('Calcul numérique', []),
    'puissances-10': ('Puissances de 10', []),
    'conversions': ('Conversions', ['puissances-10']),
    'equations-physique-mobile': ('Équations en physique (smartphone)', []),
    'equations-en-physique': ('Équations en physique', []),
    'incertitudes-TSpe': ('Incertitudes de mesure, Tle spé', SIMULATEUR),
    'incertitudes-1re': ('Incertitudes de mesure, 1re spé', SIMULATEUR),
    'incertitudes-2de': ('Incertitudes de mesure, 2de', SIMULATEUR),
    'incertitudes-TSTI2D': ('Incertitudes de mesure, Tle STI2D', SIMULATEUR),
}


def remplacer(texte, avant, apres):
    """Remplacement obligatoire : le script s'arrête si le code visé a changé."""
    if avant not in texte:
        raise SystemExit(f'zips-presentation.py : texte introuvable, à adapter : {avant}')
    return texte.replace(avant, apres)


def fabriquer(dossier, titre, ajouts):
    f = {}
    for a in [dossier] + ajouts:
        fichiers, alertes = paquet.fichiers_communs(DEPOT, 'applications/' + a, DEPOT / 'Elea27/commun')
        for x in alertes:
            print('  attention :', x)
        f.update(fichiers)
    del f['elea/elea-scorm.js']
    f = {re.sub(r'^elea/', 'ressources/', c): v for c, v in f.items()}

    for c in list(f):
        if not c.endswith(('.html', '.css', '.js')):
            continue
        t = f[c].decode('utf-8')
        # police et Tailwind : dossier « ressources » au lieu de « elea »
        t = t.replace('../elea/tailwind', '../ressources/tailwind').replace('../elea/police/', '../ressources/police/')
        # liens écrits vers une application absente du zip : site en ligne
        def en_ligne(m):
            chemin = paquet.posixpath.normpath(paquet.posixpath.join(paquet.posixpath.dirname(c), m[2]))
            return m[0] if chemin in f or '/' not in chemin.removeprefix('applications/') else m[1] + SITE + chemin
        t = re.sub(r'''((?:href=|lien: *|url: *)["'])((?:\.\./)+[A-Za-z0-9-]+/(?:modules/)?[\w-]+\.html)''', en_ligne, t)
        f[c] = t.encode('utf-8')

    # sommaire commun : portail et applications absentes → site en ligne
    c = 'applications/assets/sommaire.js'
    if c in f:
        t = f[c].decode('utf-8')
        t = remplacer(t, 'href="../../index.html"', f'href="{SITE}index.html" target="_blank" rel="noopener"')
        t = remplacer(t, "C.spa ? '../../index.html' : '../../../index.html'", 'accueilApp()')
        f[c] = t.encode('utf-8')

    cible = f'applications/{dossier}/index.html'
    f['index.html'] = f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="refresh" content="0; url={cible}">
<title>{html.escape(titre)}</title>
</head>
<body style="font-family:Arial,sans-serif;padding:2rem"><a href="{cible}">Ouvrir {html.escape(titre)}</a></body>
</html>
'''.encode('utf-8')
    sortie = PRESENTATION / 'telechargements' / f'{dossier}.zip'
    paquet.ecrire_zip(sortie, f)
    return len(f), sortie.stat().st_size


def main():
    (PRESENTATION / 'telechargements').mkdir(exist_ok=True)
    page = PRESENTATION / 'index.html'
    t = page.read_text(encoding='utf-8')
    for dossier, (titre, ajouts) in APPLIS.items():
        n, taille = fabriquer(dossier, titre, ajouts)
        ko = round(taille / 1000)
        print(f'{dossier:28}{n:4} fichiers {ko:5} Ko')
        t, k = re.subn(rf'(<em data-zip="{dossier}">)[^<]*', lambda m: f'{m[1]}{ko}\u00a0Ko', t)
        if k != 1:
            print(f'  attention : taille de {dossier} absente de la présentation')
    page.write_text(t, encoding='utf-8')


if __name__ == '__main__':
    main()
