#!/usr/bin/env python3
# Compare les exercices des parcours avec la feuille reprise dans l'application du chapitre (modules/exercices.js).
# Usage : python3 parcours/verifier.py
import json, pathlib, re, subprocess, sys
ici = pathlib.Path(__file__).parent
# lit un fichier de données avec Node : PARCOURS.lancer est remplacé par une fonction qui affiche les données
LIRE = "globalThis.window=globalThis;globalThis.PARCOURS={n:x=>x,l:(...x)=>x.join(' '),fr:(a,b)=>a+'/'+b,lancer:d=>console.log(JSON.stringify(d))};require(process.argv[1])"
# titre comparable : sans « Exercice 5 p. 12 : », sans majuscules
def titre(t): return re.sub(r'^exercice \w+( p\. \d+)? ?: ?', '', simple(t).casefold())
def simple(t): return re.sub(r'\s+', ' ', t.replace('\u00a0', ' ').replace('’', "'")).strip()
erreurs = 0
def signaler(*m):
    global erreurs
    erreurs += 1; print('  ✗', *m)
for f in sorted((ici / 'donnees').glob('*.js')):
    d = json.loads(subprocess.run(['node', '-e', LIRE, str(f.resolve())], capture_output=True, text=True, check=True).stdout)
    print(f.name, ':', len(d['competences']), 'compétences,', len(d['exercices']), 'exercices')
    appli = d['cle'].removesuffix('-parcours')
    texte = (ici.parent / appli / 'modules/exercices.js').read_text(encoding='utf-8')
    # { id: '5' ou 'E5' ou 'A', groupe: …, titre: '…' } : titre de chaque exercice de l'application, par numéro (l'ordre du fichier ne compte pas)
    appli_ = {}
    for i, a, b in re.findall(r"""id: ['"]([A-Z]?\d+\w*|[A-Z])['"], (?:num: [^,]+, )?groupe: [^,]+, titre: (?:'((?:[^'\\]|\\.)*)'|"([^"]*)")""", texte):
        appli_[re.sub(r'^[A-Z](?=\d)', '', i)] = titre((a or b).replace("\\'", "'"))
    vus = set()
    for i, x in enumerate(d['exercices']):
        # numéro écrit dans le repère (« Exercice 10 p. 145 ») s'il y en a un, sinon place dans la liste ; un sujet sans numéro est cherché par son titre
        repere = x[3] if len(x) > 3 and x[3] else f'Exercice {i + 1}'
        m = re.search(r'\d+', repere); t = titre(x[1])
        num = m[0] if m else next((k for k, v in appli_.items() if v == t), None)
        vus.add(num)
        if num not in appli_: signaler(f'{repere} « {x[1]} » : absent de l\'application')
        elif appli_[num] != t: signaler(f'{repere} : application « {appli_[num]} », parcours « {t} »')
    for k in appli_.keys() - vus: signaler(f'exercice {k} de l\'application absent du parcours : « {appli_[k]} »')
    noms, ids, cites = [e[0] for e in d['exercices']], [c['id'] for c in d['competences']], set()
    for t in (noms, ids):
        for x in {x for x in t if t.count(x) > 1}: signaler('nom en double :', x)
    for k, c in enumerate(d['competences']):
        if not c['ex']: print('  · sans exercice sur la feuille :', c['id'])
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
