#!/usr/bin/env python3
# Contrôle competences.txt et relie chaque compétence aux exercices papier (Exercices-TSpe4).
# Usage : python3 generer.py CHEMIN/Cours-TSpe
import re, sys, json, pathlib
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
        for m in re.finditer(r'^@(ex|bac) ([^|]+)\|', (src / f'chap{int(n):02d}.txt').read_text(encoding='utf-8'), re.M):
            k += 1
            if m[1] == 'bac': bac.append({'n': k, 'titre': m[2].strip()})
            else: ex.setdefault(m[2].split(' – ')[0].strip(), []).append(k)
        c = {'n': int(n), 'titre': t, 'competences': [], 'bac': bac}; c['_ex'] = ex; c['_vus'] = set()
        chaps.append(c); continue
    i, nat, txt, notions = [x.strip() for x in l.split('|')]
    assert nat in 'DFMXEN' and i.startswith(f"{c['n']}."), l
    nums = []
    for no in filter(None, (x.strip() for x in notions.split(' ; '))):
        if no not in c['_ex']: print('notion inconnue', i, repr(no)); continue
        c['_vus'].add(no); nums += c['_ex'][no]
    c['competences'].append({'id': i, 'nature': nat, 'texte': txt, 'exercices': sorted(set(nums))})
for c in chaps:
    for no in c.pop('_ex').keys() - c.pop('_vus'): print('notion sans compétence', c['n'], no)
print(len(chaps), 'chapitres,', sum(len(c['competences']) for c in chaps), 'compétences')
(ici / 'competences.js').write_text('// Généré par generer.py : ne pas modifier à la main\nwindow.COMPETENCES = ' + json.dumps(chaps, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
