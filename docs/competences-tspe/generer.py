#!/usr/bin/env python3
# Contrôle competences.txt et bac.txt, relie chaque compétence aux exercices papier (Exercices-TSpe4),
# compte sa fréquence dans les sujets de bac et lui donne un niveau de priorité.
# Usage : python3 generer.py CHEMIN/Cours-TSpe
import re, sys, json, pathlib
# Seuils de priorité, en part des sujets où la compétence était évaluable (à modifier ici)
SEUIL_1A = 0.15   # définition ou formule : 1a si elle atteint ce seuil, sinon 1b
SEUIL_2 = 0.20    # autre compétence : niveau 2 à partir de ce seuil
SEUIL_3 = 0.08    # niveau 3 à partir de ce seuil, sinon niveau 4
ici = pathlib.Path(__file__).parent
src = pathlib.Path(sys.argv[1]) / 'Exercices-TSpe4/_sources/chapitres'
chaps, c = [], None
for l in (ici / 'competences.txt').read_text(encoding='utf-8').splitlines():
    if not l.strip() or l.startswith('#'): continue
    if l.startswith('@chap'):
        n, t = re.match(r'@chap (\d+) (.+)', l).groups()
        # exercices : numéro = rang du bloc @ex / @bac dans le fichier du chapitre
        ex, bac = {}, []
        k = 0
        # le chapitre 0 (compétences transversales) n'a pas de feuille d'exercices
        texte = (src / f'chap{int(n):02d}.txt').read_text(encoding='utf-8') if int(n) else ''
        for m in re.finditer(r'^@(ex|bac) ([^|]+)\|', texte, re.M):
            k += 1
            if m[1] == 'bac': bac.append({'n': k, 'titre': m[2].strip()})
            else: ex.setdefault(m[2].split(' – ')[0].strip(), []).append(k)
        c = {'n': int(n), 'titre': t, 'competences': [], 'bac': bac}; c['_ex'] = ex; c['_vus'] = set()
        chaps.append(c); continue
    i, nat, txt, notions, formule = ([x.strip() for x in l.split('|')] + [''])[:5]
    assert nat in 'DFMXEN' and i.startswith(f"{c['n']}."), l
    nums = []
    for no in filter(None, (x.strip() for x in notions.split(' ; '))):
        if no not in c['_ex']: print('notion inconnue', i, repr(no)); continue
        c['_vus'].add(no); nums += c['_ex'][no]
    c['competences'].append({'id': i, 'nature': nat, 'texte': txt, 'exercices': sorted(set(nums))} | ({'formule': formule} if formule else {}))
for c in chaps:
    for no in c.pop('_ex').keys() - c.pop('_vus'): print('notion sans compétence', c['n'], no)
# --- sujets de bac ---
toutes = {k['id']: k for c in chaps for k in c['competences']}
exclu, sujets = {}, []
for l in (ici / 'bac.txt').read_text(encoding='utf-8').splitlines():
    if not l.strip() or l.startswith('#'): continue
    if l.startswith('@exclu'):
        an, liste = re.match(r'@exclu (\d+) : (.+)', l).groups()
        exclu[int(an)] = {i for x in liste.split() for i in ([x] if '.' in x else [k for k in toutes if k.startswith(x + '.')])}
        assert exclu[int(an)] <= toutes.keys(), exclu[int(an)] - toutes.keys()
        continue
    p = [x.strip() for x in l.split('|')]
    if l.startswith('@sujet'):
        sujets.append({'annee': int(p[0].split()[1]), 'nom': p[1], 'url': p[2], 'exercices': []}); continue
    ids = p[3].split()
    for i in ids: assert i in toutes, (i, l)
    assert len(ids) == len(set(ids)), l
    sujets[-1]['exercices'].append({'n': int(p[0]), 'titre': p[1], 'url': p[2], 'ids': ids})

# --- fréquence et niveau ---
for i, k in toutes.items():
    ok = [r for r, s in enumerate(sujets) if i not in exclu.get(s['annee'], ())]    # sujets où la compétence était évaluable
    vus = [[r, e['n']] for r in ok for e in sujets[r]['exercices'] if i in e['ids']]  # [rang du sujet, exercice]
    k['nb'] = len({r for r, _ in vus}); k['sur'] = len(ok); k['freq'] = round(k['nb'] / k['sur'], 3)
    if k['nature'] in 'DF': k['niveau'] = 1; k['rang'] = 'a' if k['freq'] >= SEUIL_1A else 'b'
    else: k['niveau'] = 2 if k['freq'] >= SEUIL_2 else 3 if k['freq'] >= SEUIL_3 else 4
    k['sujets'] = vus
print(len(chaps), 'chapitres,', len(toutes), 'compétences,', len(sujets), 'sujets,', sum(len(s['exercices']) for s in sujets), 'exercices de bac')
for nv in ('1a', '1b', '2', '3', '4'): print('niveau', nv, ':', sum(str(k['niveau']) + k.get('rang', '') == nv for k in toutes.values()))
# les compétences sont rangées par priorité par l'outil ; ici, elles restent dans l'ordre du cours
for s in sujets:
    for e in s['exercices']: del e['ids']
def typo(x):
    # espaces insécables : avant : ; ? ! », après «, autour de = et /
    if isinstance(x, dict): return {k: v if k == 'url' else typo(v) for k, v in x.items()}
    if isinstance(x, list): return [typo(v) for v in x]
    if not isinstance(x, str): return x
    return re.sub(r'« ', '«\u00a0', re.sub(r' ([=/]) ', '\u00a0\\1\u00a0', re.sub(r' ([:;?!»])', '\u00a0\\1', x)))
js = lambda x: json.dumps(typo(x), ensure_ascii=False, separators=(',', ':'))
lignes = ',\n'.join('{"n":%d,"titre":%s,"bac":%s,"competences":[\n %s\n]}' % (c['n'], js(c['titre']), js(c['bac']), ',\n '.join(map(js, c['competences']))) for c in chaps)
(ici / 'competences.js').write_text('// Généré par generer.py : ne pas modifier à la main\nwindow.COMPETENCES = [\n' + lignes + '\n];\nwindow.SEUILS_NIVEAUX = ' + js({'s1a': SEUIL_1A, 's2': SEUIL_2, 's3': SEUIL_3}) + ';\nwindow.SUJETS_BAC = [\n' + ',\n'.join(map(js, sujets)) + '\n];\n', encoding='utf-8')
