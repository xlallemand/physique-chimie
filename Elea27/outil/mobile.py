"""
Application mobile (séances guidées par les compétences) dans Éléa : une seule activité.

Une application mobile (ex. equations-physique-mobile) n'a pas de cours linéaire : l'élève
fait des séances, l'application suit ses compétences. Elle entre donc dans Éléa en UNE
activité « Paquetage SCORM » qui contient toute l'application (accueil, découverte,
séances, suivi, fiches). Le même parcours (.mbz) sert à toutes les classes : une fois restauré,
le professeur ouvre l'activité et règle le niveau, les compétences, les séances et la note
(commun/elea-reglages.js) ; les réglages sont gardés dans la description de l'activité.

Contenu d'un paquet (arborescence du dépôt conservée, comme paquet.py) :
  - le dossier de l'application et les fichiers communs qu'elle charge ;
    sans la sauvegarde (modules/sauvegarde.js, service worker, manifeste) : Éléa garde la progression ;
  - chaque page commence par elea/elea-page.js (stockage du lanceur, plein écran, pastille
    Sauvegarde masquée) ; la visite guidée perd ses écrans « sauvegarde » et « installation » ;
  - elea/lanceur.html (page lancée), elea/elea-reglages.js (réglages du professeur, aide : elea-reglages-aide.js) et elea/elea-appli.js : connexion SCORM, stockage gardé
    par Éléa, notes des grandes compétences et niveaux des succès (commun/elea-appli.js).
"""
import re
import unicodedata

from . import paquet

# applications mobiles prises en charge : objet JS, fichiers à lire, titre court dans Éléa
MOBILES = {
    'equations-physique-mobile': {'objet': 'EPM', 'titre': 'Équations en physique'},
}
CLASSES = [('2de', '2de'), ('1re', '1re'), ('tle', 'Terminale')]
DEFAUT = '2de'                      # niveau tant que le professeur n'a rien réglé
RANG = {c: k for k, (c, _) in enumerate(CLASSES)}
# fichiers de l'application retirés du paquet (sauvegarde, installation sur l'écran d'accueil)
RETIRES = ('modules/sauvegarde.js', 'sw.js', 'manifest.webmanifest')


def slug(texte):
    """Identifiant d'objectif SCORM : ASCII sans espace (« Le défi d’Isaac » → « Le-defi-d-Isaac »)."""
    t = unicodedata.normalize('NFKD', re.sub(r'<[^>]+>', '', texte).replace('’', ' ')).encode('ascii', 'ignore').decode()
    return re.sub(r'[^A-Za-z0-9]+', '-', t).strip('-')


def lire_competences(depot, appli):
    """Familles et compétences (classe minimale, titre) lues dans modules/competences.js."""
    t = (depot / appli / 'modules' / 'competences.js').read_text(encoding='utf-8')
    bloc = re.search(r'const familles = \[(.*?)\n  \];', t, re.S).group(1)
    familles = [{'id': i, 'nom': n} for i, n in re.findall(r"\{ id: '(\w+)', nom: '([^']+)'", bloc)]
    comps = [{'id': i, 'f': f, 'classe': c, 'titre': titre} for i, f, c, titre in
             re.findall(r"\{ id: '(\w+)', famille: '(\w+)', niveau: \d+, prerequis: \[[^\]]*\], classe: '(\w+)', titre: '([^']+)'", t)]
    if not familles or not comps or any(c['classe'] not in RANG for c in comps):
        raise SystemExit(f'{appli} : familles ou compétences illisibles dans modules/competences.js')
    return familles, comps


def lire_succes(depot, appli):
    """Succès déclarés dans modules/mes-succes.js : [(id, nom)], dans l'ordre de la carte « Mes succès »."""
    t = (depot / appli / 'modules' / 'mes-succes.js').read_text(encoding='utf-8')
    s = re.findall(r"\{ id: '([\w-]+)', ic: '[^']*', nom: '([^']+)'", t)
    if not s:
        raise SystemExit(f'{appli} : succès illisibles dans modules/mes-succes.js')
    return s


def remplacer(texte, avant, apres, fichier):
    """Remplacement qui doit trouver son motif exactement une fois (sinon l'application a changé : on s'arrête)."""
    n = len(re.findall(avant, texte, re.S))
    if n != 1:
        raise SystemExit(f'{fichier} : motif trouvé {n} fois au lieu d\'une ({avant[:60]}…) : mettre à jour Elea27/outil/mobile.py')
    return re.sub(avant, lambda m: apres, texte, flags=re.S)


def visite_sans_sauvegarde(texte, fichier):
    """Visite guidée (modules/tutoriel.js) : sans les écrans « sauvegarde » et « installation »,
    ni la pastille Sauvegarde de l'image du menu ; les fiches deviennent le dernier écran."""
    texte = remplacer(texte, r'<span class="tu-m-pil tu-g" data-z="sauvegarde installation">⤓ Sauvegarde</span>', '', fichier)
    texte = remplacer(texte, r",\n\n    \{ id: 'sauvegarde', .*?blocInstall\(\) \+ '</div>' \}\n  \];", '\n  ];', fichier)
    texte = remplacer(texte, r"\{ id: 'fiches', zone: 'fiches', rendu:", "{ id: 'fiches', zone: 'fiches', dernier: true, rendu:", fichier)
    return texte


def config(depot, appli):
    """Réglages du lanceur (window.ELEA_CONFIG) : tout ce que le professeur peut choisir."""
    familles, comps = lire_competences(depot, appli)
    return {
        'app': appli, 'page': f'../{appli}/index.html', 'titre': MOBILES[appli]['titre'],
        'classes': [list(c) for c in CLASSES], 'defaut': DEFAUT,
        'familles': [{'id': f['id'], 'obj': f"C{k}-{slug(f['nom'])}", 'nom': f['nom']} for k, f in enumerate(familles, 1)],
        'comps': comps,
        'succes': [{'id': i, 'obj': f'S{k:02d}-{slug(n)}', 'nom': n} for k, (i, n) in enumerate(lire_succes(depot, appli), 1)],
        'nbOcc': 10, 'minOcc': 4, 'pleine': 4,
    }


def lanceur(cfg):
    """Page lancée par l'activité : connexion SCORM et cadre de l'application (commun/elea-appli.js)."""
    import json
    js = json.dumps(cfg, ensure_ascii=False, indent=1)
    return f'''<!DOCTYPE html>
<html lang="fr" data-matiere="maths">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{cfg['titre']}</title>
<link rel="stylesheet" href="../assets/theme.css">
<link rel="stylesheet" href="../equilibrer-reactions/modules/er.css">
<link rel="stylesheet" href="elea-reglages.css">
<script>
// réglages du lanceur, fabriqués par Elea27/outil/mobile.py (niveaux, compétences, succès)
window.ELEA_CONFIG = {js};
</script>
</head>
<body>
<!-- l'application dans son cadre, ou les réglages du professeur (elea-appli.js) -->
<div id="lanceur"></div>
<script src="elea-reglages-aide.js"></script>
<script src="elea-reglages.js"></script>
<script src="elea-appli.js"></script>
</body>
</html>
'''


def fichiers_du_paquet(depot, appli, commun):
    """Fichiers du paquet : {chemin: octets}, et les avertissements."""
    f, alertes = paquet.fichiers_communs(depot, appli, commun)
    del f['elea/elea-scorm.js']                                   # pont des applications à pages : inutile ici
    for r in RETIRES:
        f.pop(f'{appli}/{r}', None)
    objet = MOBILES[appli]['objet']
    for c in sorted(f):
        if not c.startswith(appli + '/'):
            continue
        if c.endswith('.html'):
            t = f[c].decode('utf-8')
            t = remplacer(t, r'\n<script src="(?:modules/)?sauvegarde\.js"></script>', '', c)
            page = (f'<script src="{paquet.relatif(c, "elea/elea-page.js")}" data-app="{appli}" data-objet="{objet}"></script>')
            t = remplacer(t, r'<meta charset="UTF-8">\n', '<meta charset="UTF-8">\n' + page + '\n', c)
            f[c] = t.encode('utf-8')
        elif c == f'{appli}/modules/tutoriel.js':
            f[c] = visite_sans_sauvegarde(f[c].decode('utf-8'), c).encode('utf-8')
    for nom in ('elea-reglages-aide.js', 'elea-reglages.js', 'elea-reglages.css', 'elea-appli.js', 'elea-page.js'):
        f[f'elea/{nom}'] = (commun / nom).read_bytes()
    f['elea/lanceur.html'] = lanceur(config(depot, appli)).encode('utf-8')
    return f, alertes


def generer(depot, elea, appli, mbz, procedure_mobile):
    """Un seul parcours pour toutes les classes : Elea27/<appli>/<appli>.mbz et scorm/<appli>.zip."""
    sortie = elea / appli
    (sortie / 'scorm').mkdir(parents=True, exist_ok=True)
    for ancien in list((sortie / 'scorm').glob('*.zip')) + list(sortie.glob('*.mbz')):
        ancien.unlink()
    titre = MOBILES[appli]['titre']
    fichiers, alertes = fichiers_du_paquet(depot, appli, elea / 'commun')
    act = {'section': 1, 'page': appli, 'onglet': 'appli', 'type': 'appli', 'titre': titre, 'ident': appli,
           'lancement': 'elea/lanceur.html'}
    fichiers['imsmanifest.xml'] = paquet.manifeste(act, sorted(fichiers)).encode('utf-8')
    act['fichiers'] = fichiers
    act['zip'] = sortie / 'scorm' / f'{appli}.zip'
    paquet.ecrire_zip(act['zip'], fichiers)
    section = {'n': 1, 'titre': titre, 'resume': 'Résoudre une équation de physique en déplaçant les grandeurs.'}
    fichier_mbz = sortie / f'{appli}.mbz'
    mbz.fabriquer(fichier_mbz, nom_cours=titre, court=appli, sections=[section], activites=[act])
    cfg = config(depot, appli)
    par_classe = [(nom, [c for c in cfg['comps'] if RANG[c['classe']] <= RANG[classe]]) for classe, nom in CLASSES]
    print(f"{titre} : {', '.join(f'{len(l)} compétences en {nom}' for nom, l in par_classe)}, {len(cfg['succes'])} succès → "
          f"{fichier_mbz.relative_to(depot)} ({fichier_mbz.stat().st_size // 1024} Ko)")
    for alerte in alertes:
        print('  attention :', alerte)
    procedure_mobile(sortie / 'PROCEDURE.md', appli, titre, cfg, par_classe)
