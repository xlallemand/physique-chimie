#!/usr/bin/env python3
# Compare les exercices des parcours avec la feuille suivie : celle de l'application du chapitre (docs/competences-tspe/feuilles.txt),
# ou la feuille papier du dépôt Cours-TSpe si les données ont un champ feuille (ex. 'Exercices-TSpe4').
# STI2D (sti-NN) : les feuilles progressives, listées dans docs/competences-sti2d/feuilles.txt.
# Usage : python3 applications/parcours/verifier.py [CHEMIN/Cours-TSpe]   (par défaut : dossier Cours-TSpe à côté de celui-ci)
import json, pathlib, re, subprocess, sys
ici = pathlib.Path(__file__).resolve().parent
cours = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ici.parents[2] / 'Cours-TSpe'
niveaux = {'spe': 'tspe', 'sti': 'sti2d'}          # début du nom du fichier → dossier des compétences
# lit un fichier de données avec Node : PARCOURS.lancer est remplacé par une fonction qui affiche les données
LIRE = "globalThis.window=globalThis;globalThis.PARCOURS={n:x=>x,nuc:(a,z,x)=>x,l:(...x)=>x.join(' '),fr:(a,b)=>a+'/'+b,vec:x=>x,rac:x=>x,lancer:d=>console.log(JSON.stringify(d))};require(process.argv[1])"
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
    if f.stem.startswith('sti'):
        # STI2D : feuille progressive, listée dans docs/competences-sti2d/feuilles.txt
        texte = (ici.parents[1] / 'docs/competences-sti2d/feuilles.txt').read_text(encoding='utf-8')
        def feuille(n):
            bloc = re.search(rf"^@chap {n} \|.*\n((?:(?!@).*\n?)*)", texte, re.M)
            return [simple(x.split('|')[1]) for x in bloc[1].splitlines() if re.match(r'\d+ \|', x)] if bloc else []
        papier = feuille(d['numero'])
        # exercice pris dans la feuille d'un autre chapitre (repère « Chapitre 6, exercice 9 ») : titre et PDF contrôlés
        for e in [e for e in d['exercices'] if len(e) > 4 and e[4]]:
            m = re.fullmatch(r'Chapitre (\d+), exercice (\d+)', simple(e[3]))
            if not m: continue
            t = dict(enumerate(feuille(int(m[1])), 1)).get(int(m[2]), '(absent)')
            if t != simple(e[1]): signaler(f'{e[3]} : feuille « {t} », parcours « {e[1]} »')
            if any(f'chap{int(m[1]):02d}-' not in p for p in e[4].values()): signaler("PDF d'un autre chapitre :", e[3])
        ici_ = [simple(e[1]) for e in d['exercices'] if not (len(e) > 4 and e[4])]
        for i in range(max(len(papier), len(ici_))):
            a, b = papier[i] if i < len(papier) else '(absent)', ici_[i] if i < len(ici_) else '(absent)'
            if a != b: signaler(f'exercice {i + 1} : feuille « {a} », parcours « {b} »')
    elif d.get('feuille'):
        f_ = cours / d['feuille'] / '_sources/chapitres' / f"chap{d['numero']:02d}.txt"
        if f_.exists():
            papier = [simple(m) for m in re.findall(r'^@(?:ex|bac) ([^|]+)\|', f_.read_text(encoding='utf-8'), re.M)]
            ici_ = [simple(e[1]) for e in d['exercices'] if not (len(e) > 4 and e[4])]
            for i in range(max(len(papier), len(ici_))):
                a, b = papier[i] if i < len(papier) else '(absent)', ici_[i] if i < len(ici_) else '(absent)'
                if a != b: signaler(f'exercice {i + 1} : feuille « {a} », parcours « {b} »')
        else: signaler(f"feuille {d['feuille']} non contrôlée, dépôt du cours introuvable : donner son chemin (python3 applications/parcours/verifier.py CHEMIN/Cours-TSpe)")
    else:
        # feuille suivie par l'application du chapitre, listée dans docs/competences-tspe/feuilles.txt (« hors » : exercice de l'application absent du papier)
        texte = (ici.parents[1] / 'docs/competences-tspe/feuilles.txt').read_text(encoding='utf-8')
        bloc = re.search(rf"^@chap {d['numero']} \|.*\n((?:(?!@).*\n?)*)", texte, re.M)[1]
        lignes = [[simple(c) for c in x.split('|')] for x in bloc.splitlines() if '|' in x]
        papier = {x[0]: titre(x[1]) for x in lignes if not x[0].startswith('Bac')}
        hors = {x[0] for x in lignes if 'hors' in x[-1].split()}
        vus = set()
        for i, x in enumerate(d['exercices']):
            if len(x) > 4 and x[4]: continue          # sujet ajouté avec ses propres PDF : pas dans la feuille
            # numéro : celui du repère (« Exercice 1 bis ») s'il y en a un, sinon la place dans la liste ; repère sans numéro : cherché par le titre
            repere = x[3] if len(x) > 3 and x[3] else f'Exercice {i + 1}'
            m = re.fullmatch(r'Exercice (\d+.*)', simple(repere)); t = titre(x[1])
            num = m[1] if m else next((k for k, v in papier.items() if v == t), None)
            vus.add(num)
            if num not in papier: signaler(f'{repere} « {x[1]} » : absent de la feuille')
            elif papier[num] != t: signaler(f'{repere} : feuille « {papier[num]} », parcours « {t} »')
        for k in papier.keys() - vus - hors: signaler(f'exercice {k} de la feuille absent du parcours : « {papier[k]} »')
    # PDF joints à un exercice : les fichiers doivent exister
    for x in d['exercices']:
        for p in (x[4] if len(x) > 4 and x[4] else {}).values():
            if not (ici / p).exists(): signaler('PDF absent :', p)
    # aucune compétence du bac ne doit manquer, même sans exercice
    liste = ici.parents[1] / 'docs' / ('competences-' + niveaux[f.stem.split('-')[0]]) / 'competences.js'
    chap = json.loads(subprocess.run(['node', '-e', "globalThis.window=globalThis;require(process.argv[1]);console.log(JSON.stringify((window.COMPETENCES||window.COMPETENCES_STI2D).find(c=>c.n===+process.argv[2])||{competences:[]}))", str(liste), str(d['numero'])], capture_output=True, text=True, check=True).stdout)
    for k in chap['competences']:
        if k['id'] not in [c.get('ref') for c in d['competences']]: signaler('compétence du bac absente du parcours :', k['id'], k['texte'])
    noms, ids, cites = [e[0] for e in d['exercices']], [c['id'] for c in d['competences']], set()
    for t in (noms, ids):
        for x in {x for x in t if t.count(x) > 1}: signaler('nom en double :', x)
    for k, c in enumerate(d['competences']):
        if not c['ex'] and not c.get('site'): print('  · sans exercice sur la feuille :', c['id'])
        for r in [x.split(':')[0] for x in c['ex']] + re.findall(r'\{([a-z0-9-]+)\}', c['q'] + c['r']):
            cites.add(r)
            if r not in noms: signaler('exercice inconnu :', r, 'dans', c['id'])
        for v in c['av']:
            if v not in ids: signaler('prérequis inconnu :', v, 'dans', c['id']); continue
            if ids.index(v) > k or d['competences'][ids.index(v)]['palier'] > c['palier']: signaler('prérequis placé après :', v, 'pour', c['id'])
        # une page citée du site doit exister
        for p in (c.get('site') or {'pages': []})['pages']:
            if not (ici.parent / c['site']['dossier'] / 'modules' / (p[0] + '.html')).exists(): signaler('page absente :', p[0], 'dans', c['id'])
        if c['app'] and not (ici.parent / c['app'][0] / 'modules' / (c['app'][1] + '.html')).exists(): signaler('page absente :', c['app'])
    for x in noms:
        if x not in cites: signaler('exercice jamais utilisé :', x)
    for x in d['test']:
        if x not in ids: signaler('question du guide inconnue :', x)
print('Tout est cohérent.' if not erreurs else f'{erreurs} problème(s).')
sys.exit(1 if erreurs else 0)
