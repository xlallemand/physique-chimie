#!/usr/bin/env python3
# Compare les données des parcours de Tle spé avec les feuilles d'exercices papier (Exercices-TSpe4).
# Usage : python3 parcours/verifier.py CHEMIN/Cours-TSpe
import json, pathlib, re, subprocess, sys
ici = pathlib.Path(__file__).parent
feuilles = pathlib.Path(sys.argv[1]) / 'Exercices-TSpe4/_sources/chapitres'
# lit un fichier de données avec Node : PARCOURS.lancer est remplacé par une fonction qui affiche les données
LIRE = "globalThis.window=globalThis;globalThis.PARCOURS={n:x=>x,l:(...x)=>x.join(' '),fr:(a,b)=>a+'/'+b,lancer:d=>console.log(JSON.stringify(d))};require(process.argv[1])"
def simple(t): return re.sub(r'\s+', ' ', t.replace('\u00a0', ' ').replace('’', "'")).strip()
erreurs = 0
def signaler(*m):
    global erreurs
    erreurs += 1; print('  ✗', *m)
for f in sorted((ici / 'donnees').glob('spe-*.js')):
    d = json.loads(subprocess.run(['node', '-e', LIRE, str(f.resolve())], capture_output=True, text=True, check=True).stdout)
    print(f.name, ':', len(d['competences']), 'compétences,', len(d['exercices']), 'exercices')
    texte = (feuilles / f"chap{d['numero']:02d}.txt").read_text(encoding='utf-8')
    papier = [simple(m) for m in re.findall(r'^@(?:ex|bac) ([^|]+)\|', texte, re.M)]
    ici_ = [simple(e[1]) for e in d['exercices']]
    for i in range(max(len(papier), len(ici_))):
        a, b = papier[i] if i < len(papier) else '(absent)', ici_[i] if i < len(ici_) else '(absent)'
        if a != b: signaler(f'exercice {i + 1} : feuille « {a} », parcours « {b} »')
    noms, ids, cites = [e[0] for e in d['exercices']], [c['id'] for c in d['competences']], set()
    for t in (noms, ids):
        for x in {x for x in t if t.count(x) > 1}: signaler('nom en double :', x)
    for k, c in enumerate(d['competences']):
        if not c['ex']: signaler('sans exercice :', c['id'])
        for r in [x.split(':')[0] for x in c['ex']] + re.findall(r'\{([a-z0-9-]+)\}', c['q'] + c['r']):
            cites.add(r)
            if r not in noms: signaler('exercice inconnu :', r, 'dans', c['id'])
        for v in c['av']:
            if v not in ids: signaler('prérequis inconnu :', v, 'dans', c['id']); continue
            if ids.index(v) > k or d['competences'][ids.index(v)]['palier'] > c['palier']: signaler('prérequis placé après :', v, 'pour', c['id'])
        # une page citée du site doit exister
        if c['app'] and not (ici.parent / c['app'][0] / 'modules' / (c['app'][1] + '.html')).exists(): signaler('page absente :', c['app'])
    for x in noms:
        if x not in cites: signaler('exercice jamais utilisé :', x)
    for x in d['test']:
        if x not in ids: signaler('question du guide inconnue :', x)
print('Tout est cohérent.' if not erreurs else f'{erreurs} problème(s).')
sys.exit(1 if erreurs else 0)
