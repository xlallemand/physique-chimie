#!/usr/bin/env python3
# Contrôle competences.txt et sujets.txt, compte les fréquences au bac, fixe les niveaux,
# puis écrit competences.js (données de l'outil ; page de relecture et de modification : index.html).
# Exercices : feuilles les plus récentes (feuilles.txt), avec leurs PDF (exercices-sti2d/).
# Usage : python3 generer.py
import re, json, pathlib
ici = pathlib.Path(__file__).parent
racine = ici.parent.parent / 'applications'

# Seuils de fréquence, les mêmes qu'en TSpé (SEUIL_1A : définitions et formules de rang a)
SEUIL_1A, SEUIL_2, SEUIL_3 = 0.15, 0.20, 0.08
# Parties exclues de l'écrit par les notes de service : on ne compte que les sessions où elles étaient évaluables
TOUTES = {2021, 2022, 2023, 2024, 2025, 2026}
SESSIONS = {4: {2024, 2025, 2026}, 9: {2024, 2025, 2026}, 12: {2024, 2025, 2026}, 13: {2024, 2025, 2026},
            8: {2021, 2022, 2024, 2025, 2026}}

def lignes(nom):
    return [l for l in (ici / nom).read_text(encoding='utf-8').splitlines() if l.strip() and not l.startswith('#')]
def champs(l):  # la barre de séparation est entourée d'espaces, ce qui protège |Δm|
    return [x.strip() for x in re.split(r'(?<=\s)\|(?=\s|$)', l)]

# Feuilles d'exercices
feuilles = {}
for l in lignes('feuilles.txt'):
    p = champs(l)
    if l.startswith('@chap'):
        f = feuilles[int(p[0].split()[1])] = {'app': p[1], 'page': p[2] if len(p) > 2 else '', 'feuille': [], 'bac': []}; continue
    op = p[2].split() if len(p) > 2 else []
    x = {'n': p[0], 'titre': re.sub(r' (?=[:;?!»])|(?<=«) ', '\u00a0', p[1])}
    if 'bac' in op: f['bac'].append(dict(x))
    x |= {'ids': [o[3:]] for o in op if o.startswith('id=')} | ({'hors': True} if 'hors' in op else {})
    f['feuille'].append(x)
for n, f in feuilles.items():
    assert (racine / f['app'] / 'index.html').exists(), f['app']
    ns = [x['n'] for x in f['feuille']]; assert len(ns) == len(set(ns)), n
    # énoncé et correction à télécharger, chemins depuis applications/
    f['pdf'], f['pdfCorrection'] = (f'exercices-sti2d/chap{n:02d}-{x}.pdf' for x in ('exercices', 'correction'))
    for x in (f['pdf'], f['pdfCorrection']): assert (racine / x).exists(), x
    if not f['page']: del f['page']; continue
    assert (racine / f['app'] / f['page']).exists(), f['page']
    code = (racine / f['app'] / 'modules/exercices.js').read_text(encoding='utf-8')
    for x in f['feuille']:
        for i in x.get('ids', [x['n']]): assert re.search(r"\bid: *'" + re.escape(i) + r"'", code), (n, i)

# Compétences
chaps, comp = [], {}
for l in lignes('competences.txt'):
    if l.startswith('@chap'):
        n, t = re.match(r'@chap (\d+) (.+)', l).groups(); n = int(n)
        c = {'n': n, 'titre': t, 'competences': []} | feuilles.get(n, {'feuille': [], 'bac': []})
        chaps.append(c); continue
    p = champs(l); i, nat, txt = p[:3]
    # numéros de la feuille, rangés dans son ordre ; un exercice propre à l'application n'est pas un exercice papier
    papier = [x['n'] for x in c['feuille'] if not x.get('hors')]
    ex = [x.strip() for x in p[3].split(' ; ') if x.strip()]
    for x in ex: assert x in papier, ('exercice introuvable', i, x)
    ex.sort(key=papier.index)
    assert nat in 'DFMXEN' and i.startswith(f"{c['n']}.") and i not in comp, l
    d = {'id': i, 'nature': nat, 'texte': txt, 'exercices': ex}
    if len(p) > 4 and p[4]: d['formule'] = p[4]
    if len(p) > 5 and p[5]: d['lien'] = p[5]
    comp[i] = d; c['competences'].append(d)
for c in chaps:
    vus = {x for d in c['competences'] for x in d['exercices']}
    # un sujet type bac peut n'être relié à aucune compétence : il sert à réviser plusieurs chapitres
    reste = [x['n'] for x in c['feuille'] if not x.get('hors') and x['n'] not in vus and x['n'] not in [b['n'] for b in c['bac']]]
    if reste: print('exercices sans compétence, chapitre', c['n'], reste)
for d in comp.values():
    if 'lien' in d: assert comp[d['lien']].get('lien') == d['id'], d

# Sujets
sujets = []
for l in lignes('sujets.txt'):
    p = champs(l)
    if l.startswith('@sujet'):
        sujets.append({'id': p[0].split()[1], 'annee': int(p[1]), 'centre': p[2], 'jour': p[3],
                       'nom': p[2] + ('' if p[3].isdigit() else ', ' + p[3]), 'url': p[4], 'exercices': []}); continue
    q = {}
    for t in p[2].split():
        i, qs = t.split(':'); assert i in comp and i not in q, (sujets[-1]['id'], t); q[i] = qs.split(',')
    sujets[-1]['exercices'].append({'n': p[0], 'titre': p[1], 'url': '', 'competences': list(q), 'questions': q})

# Fréquences et niveaux
for c in chaps:
    for d in c['competences']:
        ids = {d['id'], d.get('lien', d['id'])}
        ans = set().union(*(SESSIONS.get(int(i.split('.')[0]), TOUTES) for i in ids))
        base = [s for s in sujets if s['annee'] in ans]
        # même format qu'en TSpé : [rang du sujet dans SUJETS_STI2D à partir de 0, numéro d'exercice]
        ou = [[k, x['n']] for k, s in enumerate(sujets) if s in base for x in s['exercices'] if ids & set(x['competences'])]
        vus = {k for k, _ in ou}
        d['nb'], d['sur'], d['freq'], d['sujets'] = len(vus), len(base), round(len(vus) / len(base), 2), ou
        if len(base) < len(sujets): d['annees'] = sorted({s['annee'] for s in base})    # années comptées, si ce ne sont pas toutes
        f = len(vus) / len(base)
        d['niveau'] = 1 if d['nature'] in 'DF' else 2 if f >= SEUIL_2 else 3 if f >= SEUIL_3 else 4
        if d['niveau'] == 1: d['rang'] = 'a' if f >= SEUIL_1A else 'b'
print(len(chaps) - 1, 'chapitres,', len(comp), 'compétences,', len(sujets), 'sujets')
print({k: sum(d['niveau'] == k for d in comp.values()) for k in (1, 2, 3, 4)}, 'rang a :', sum(d.get('rang') == 'a' for d in comp.values()))
(ici / 'competences.js').write_text('// Généré par generer.py : ne pas modifier à la main\nwindow.COMPETENCES_STI2D = '
    + json.dumps(chaps, ensure_ascii=False, indent=1) + ';\nwindow.SUJETS_STI2D = ' + json.dumps(sujets, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
