#!/usr/bin/env python3
# Contrôle competences.txt et sujets.txt, compte les fréquences au bac, fixe les niveaux,
# puis écrit competences.js (données de l'outil) et apercu.html (liste à relire).
# Usage : python3 generer.py CHEMIN/Cours-TSTI2D
import re, sys, json, html, pathlib
ici = pathlib.Path(__file__).parent
src = pathlib.Path(sys.argv[1]) / 'TSTI2D/Exercices-progressifs/_sources/chapitres'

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

# Compétences
chaps, comp = [], {}
for l in lignes('competences.txt'):
    if l.startswith('@chap'):
        n, t = re.match(r'@chap (\d+) (.+)', l).groups(); n = int(n)
        titres, niv = [], []
        if n:
            s = (src / f'chap{n:02d}.txt').read_text(encoding='utf-8')
            titres = re.findall(r'^## (.+)', s, re.M); niv = re.findall(r'^@n (\w+)', s, re.M)
            assert len(titres) == len(niv), n
        c = {'n': n, 'titre': t, 'competences': [],
             'bac': [{'n': k + 1, 'titre': titres[k]} for k in range(len(titres)) if niv[k] in ('bac', 'rev')]}
        c['_nb'], c['_vus'] = len(titres), set(); chaps.append(c); continue
    p = champs(l); i, nat, txt = p[:3]
    # exercices retrouvés par leur titre : on peut les déplacer ou en ajouter sans rien changer ici
    ex = []
    for t in filter(None, (x.strip() for x in p[3].split(' ; '))):
        if t in titres: ex.append(titres.index(t) + 1)
        else: print('exercice introuvable', i, repr(t))
    assert nat in 'DFMXEN' and i.startswith(f"{c['n']}.") and i not in comp, l
    c['_vus'] |= set(ex)
    d = {'id': i, 'nature': nat, 'texte': txt, 'exercices': sorted(ex)}
    if len(p) > 4 and p[4]: d['formule'] = p[4]
    if len(p) > 5 and p[5]: d['lien'] = p[5]
    comp[i] = d; c['competences'].append(d)
for c in chaps:
    bac = {b['n'] for b in c['bac']}
    reste = set(range(1, c.pop('_nb') + 1)) - c.pop('_vus') - bac
    if reste: print('exercices sans compétence, chapitre', c['n'], sorted(reste))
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
        f = len(vus) / len(base)
        d['niveau'] = 1 if d['nature'] in 'DF' else 2 if f >= SEUIL_2 else 3 if f >= SEUIL_3 else 4
        if d['niveau'] == 1: d['rang'] = 'a' if f >= SEUIL_1A else 'b'
print(len(chaps) - 1, 'chapitres,', len(comp), 'compétences,', len(sujets), 'sujets')
print({k: sum(d['niveau'] == k for d in comp.values()) for k in (1, 2, 3, 4)}, 'rang a :', sum(d.get('rang') == 'a' for d in comp.values()))
(ici / 'competences.js').write_text('// Généré par generer.py : ne pas modifier à la main\nwindow.COMPETENCES_STI2D = '
    + json.dumps(chaps, ensure_ascii=False, indent=1) + ';\nwindow.SUJETS_STI2D = ' + json.dumps(sujets, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')

# Aperçu à relire
NIV = {'1a': 'Indispensable : définitions et formules fréquentes au bac', '1b': 'Indispensable : autres définitions et formules', 2: 'Indispensable : méthodes fréquentes au bac', 3: 'Réussir au bac', 4: 'Aller plus loin'}
NAT = {'D': 'définition', 'F': 'formule', 'M': 'méthode', 'X': 'démonstration', 'E': 'expérimental'}
def e(t):  # texte affiché, avec les espaces insécables
    return re.sub(r' ([:;?!=/»])', '\u00a0\\1', re.sub(r'([=/«]) ', '\\1\u00a0', html.escape(t, quote=False)))
h = []
for c in chaps:
    titre = f"{c['n']}. {c['titre']}" if c['n'] else c['titre']
    h.append(f"<details id='c{c['n']}'><summary>{e(titre)}</summary>")
    for k in NIV:
        l = sorted((d for d in c['competences'] if (d['niveau'] if d['niveau'] > 1 else '1' + d['rang']) == k), key=lambda d: -d['freq'])
        if not l: continue
        h.append(f"<h3 class='n{str(k)[0]}'>{e(NIV[k])}</h3><table><tr><th>Compétence</th><th>Nature</th><th>Au bac</th><th>Exercices papier</th></tr>")
        for d in l:
            ex = ', '.join(map(str, d['exercices'])) or ('–' if not c['n'] else 'aucun')
            h.append(f"<tr><td>{e(d['texte'])}</td><td>{NAT[d['nature']]}</td><td>{d['nb']} sur {d['sur']}</td><td>{ex}</td></tr>")
        h.append('</table>')
    if c['bac']: h.append('<p>Exercices type bac du chapitre\u00a0: ' + ', '.join(f"{b['n']} ({e(b['titre'])})" for b in c['bac']) + '.</p>')
    h.append('</details>')
h.append(f"<details><summary>Les {len(sujets)} sujets comptés</summary><ul>")
for s in sujets:
    h.append(f"<li><a href='{html.escape(s['url'])}'>{s['annee']}, {e(s['centre'])}{'' if s['jour'].isdigit() else ' (' + s['jour'] + ')'}</a>\u00a0: " + ' ; '.join(e(x['titre']) for x in s['exercices']).replace(' ;', '\u00a0;') + '</li>')
h.append('</ul></details>')
modele = (ici / 'apercu-modele.html').read_text(encoding='utf-8')
(ici / 'apercu.html').write_text(modele.replace('<!--CONTENU-->', '\n'.join(h)), encoding='utf-8')
