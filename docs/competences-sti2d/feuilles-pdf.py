#!/usr/bin/env python3
# Fabrique les feuilles d'exercices et les corrections STI2D en PDF (dossier applications/exercices-sti2d/),
# à partir des sources des fichiers Word : Cours-TSTI2D, TSTI2D/Exercices-progressifs/_sources.
# Même mise en page que les fichiers Word ; un seul endroit à modifier pour les deux : chapitres/chapNN.txt.
# Usage : python3 feuilles-pdf.py CHEMIN/Cours-TSTI2D            tous les chapitres
#         python3 feuilles-pdf.py CHEMIN/Cours-TSTI2D 5 12       seulement ces chapitres
# Il faut Playwright (Chromium) et, pour les équations, la police STIX Two Math :
#   variable d'environnement POLICE_MATH = chemin du fichier woff2 (paquet npm @fontsource/stix-two-math)
import sys, os, re, html, base64, pathlib, subprocess, json, tempfile
sys.dont_write_bytecode = True
ici = pathlib.Path(__file__).resolve().parent
sortie = ici.parent.parent / 'applications/exercices-sti2d'
sources = pathlib.Path(sys.argv[1]).resolve() / 'TSTI2D/Exercices-progressifs/_sources'
sys.path.insert(0, str(sources))
import generer as G, equations as E, dessin as D
NB = '\u00a0'

# --- équations : MathML, avec les unités vertes des corrections ---
vert = set()
mathml0 = E.mathml
def mathml(ns, coul=None, v=()):
    r = ''
    for i, n in enumerate(ns):
        # l'espace autour d'un signe est déjà mise par MathML ; les crochets des concentrations gardent leur taille
        if n[:2] == ('r', NB) and any(m[0] == 'r' and m[1] in ('=', '→', '+') for m in ns[max(0, i - 1):i] + ns[i + 1:i + 2]): continue
        x = mathml0([n], coul, v).replace('<mo>[</mo>', '<mo stretchy="false">[</mo>').replace('<mo>]</mo>', '<mo stretchy="false">]</mo>')
        # signe d'un nombre ou d'une expression (= −5) : pas d'espace après, contrairement à la soustraction
        avant = [m for m in ns[:i] if m[:2] != ('r', NB)]
        if n[:2] == ('r', '−') and (not avant or avant[-1][0] == 'r' and avant[-1][1] in ('=', '×', '(', '≈', '→')): x = x.replace('<mo>', '<mo form="prefix">')
        r += f'<mstyle mathcolor="#00A050">{x}</mstyle>' if n[0] == 'unit' and id(n) in vert else x
    return r
E.mathml = mathml

def aplatir(ns):
    return [y for n in ns for y in (aplatir(n[1]) if n[0] == 'row' else [n])]

def equation(s, cor):
    global vert
    ns = E.lire(s); vert = E.unites_vertes(ns) if cor else set()
    m = f'<math>{mathml(ns)}</math>'
    # version coupée avant chaque signe =, + ou →, utilisée seulement si l'équation est plus large que la colonne
    bouts = [[]]
    for n in aplatir(ns):
        if n[0] == 'r' and n[1] in ('=', '→', '+', '≈') and bouts[-1]: bouts.append([])
        bouts[-1].append(n)
    if len(bouts) > 1:
        coupe = '<wbr>'.join('<math>' + re.sub(r'^<mo>', '<mo form="infix">', mathml(b)) + '</math>' for b in bouts)
        m = f'<span class="eq" data-coupe="{html.escape(coupe)}">{m}</span>'
    return m

def texte(s, cor):
    r = ''
    for m in G.morceaux(G.preparer(s)):
        if m[0] == 'm': r += equation(m[1], cor); continue
        t, a = html.escape(m[1], False), m[2]
        if a.get('b'): t = f'<b>{t}</b>'
        if a.get('c'): t = f'<span style="color:#{a["c"]}">{t}</span>'
        if a.get('v'): t = f'<{a["v"][:3]}>{t}</{a["v"][:3]}>'
        r += t
    # une parenthèse et une ponctuation restent collées à l'équation
    eq = r'(?:<span class="eq"[^>]*>)?<math>(?:(?!</math>).)*</math>(?:</span>)?'
    return re.sub(r'\((' + eq + r')([.,;:)?]*)|(' + eq + r')([.,;:)?]|' + NB + r'[;:?!])',
                  lambda m: f'<span class="colle">({m[1]}{m[2]}</span>' if m[1] else f'<span class="colle">{m[3]}{m[4]}</span>', r)

def blocs(bl, cor, larg):
    r, dans = '', 0
    for b in bl:
        k = b[0]
        if k == 'item':
            dans = 1 + b[1]
            r += f'<p class="q n{b[1]}{" suite" if cor else ""}"><span class="n">{b[4]}.</span>{texte(b[3], cor)}</p>'
        elif k == 'puce': r += f'<p class="q n{min(dans, 1)}"><span class="n">•</span>{texte(b[1], cor)}</p>'
        elif k == 'eq': r += f'<p class="d{dans}">{equation(b[1], cor)}</p>'
        elif k == 'don':
            un = b[1].startswith('1|')
            r += f'<p><b><i>Donnée{"" if un else "s"}{NB}:</i></b> {texte(b[1].replace("1|", ""), cor)}</p>'
        elif k == 'p': r += f'<p class="d{dans if cor else 0}">{texte(b[1], cor) or "&nbsp;"}</p>'
        elif k == 'fig':
            f = D.FIGS[b[1]]; cm = min(b[2] or f.w / 40, larg)
            svg = base64.b64encode(f.svg().encode()).decode()
            r += f'<p class="fig"><img style="width:{cm:.2f}cm" src="data:image/svg+xml;base64,{svg}" alt=""></p>'
        elif k == 'tab':
            n = max(map(len, b[1]))
            r += '<table>' + ''.join('<tr>' + ''.join(f'<td>{texte(c, cor)}</td>' for c in l + [''] * (n - len(l))) + '</tr>' for l in b[1]) + '</table>'
    return r

STYLE = '''
@page { size: A4; margin: 1.5cm 2cm 1.5cm 2cm; }
@page :first { margin-top: 1.25cm; }
* { box-sizing: border-box; }
body { margin: 0; font: 11pt/1.16 "Liberation Serif", "Times New Roman", serif; color: #000; }
math { font-family: "STIX Two Math"; font-size: 11pt; math-style: normal; padding: 1pt 0; }
.entete { display: flex; border: .5pt solid #000; font-weight: bold; margin: 0 0 .7cm; }
.entete span { padding: .22cm .15cm; display: flex; align-items: center; }
.entete .th { width: 5cm; border-right: .5pt solid #000; }
.entete .ch { flex: 1; justify-content: flex-end; text-align: right; }
.titre { border: .5pt solid #000; text-align: center; font: bold 12pt/1.2 "Liberation Serif", serif; padding: 1pt; margin: 0 0 .35cm; }
.cols { columns: 2; column-gap: .8cm; column-fill: auto; orphans: 2; widows: 2; }
h2 { font-size: 11pt; margin: 0 0 1pt; text-decoration: underline; break-after: avoid; }
.ex { margin-bottom: .38cm; }
p { margin: 0 0 1.2pt; }
.q { position: relative; }
.n0, .d1 { margin-left: .63cm; } .n1, .d2 { margin-left: 1.26cm; }
.q .n { display: inline-block; width: .63cm; margin-left: -.63cm; }
.suite { break-after: avoid; }
.colle { white-space: nowrap; }
.fig { text-align: center; margin: 3pt 0; break-inside: avoid; }
.fig img { max-width: 100%; vertical-align: top; }
table { border-collapse: collapse; margin: 2pt auto 5pt; break-inside: avoid; }
td { border: .5pt solid #000; padding: 1pt 4pt; text-align: center; vertical-align: middle; }
table.serre td { font-size: 10pt; padding: 1pt 1.5pt; } table.serre math { font-size: 10pt; }
sub, sup { font-size: 65%; line-height: 0; }
'''

def page(ch, cor):
    corps = ''
    for i, x in enumerate(ch['exos'], 1):
        bac = ' (type bac)' if x.n in ('bac', 'rev') else ''
        b = G.blocs(x.cor if cor else x.enonce, f'chap {ch["num"]} ex {i}')
        corps += f'<div class="ex"><h2>Exercice {i}{bac}{NB}: {texte(x.titre, False)}</h2>{blocs(b, cor, 17 if cor else 8.1)}</div>'
    titre = f'Chapitre {ch["num"]}{NB}: {html.escape(G.typo(ch["titre"]))}'
    return (f'<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>{titre} - exercices{NB + ": correction" if cor else ""}</title><style>{POLICE}{STYLE}</style></head><body>'
            f'<div class="entete"><span class="th">{html.escape(ch["theme"])}</span><span class="ch">{titre}</span></div>'
            f'<div class="titre">Exercices{NB + ": correction" if cor else ""}</div><div class="{"" if cor else "cols"}">{corps}</div></body></html>')

# --- impression par Chromium : coupe les équations trop larges et signale ce qui dépasse encore ---
RENDU = r'''
const fs = require('fs'), { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 643, height: 1000 } });
  for (const f of JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))) {
    await p.goto('file://' + f.html); await p.emulateMedia({ media: 'print' });
    const pb = await p.evaluate(async () => {
      await document.fonts.load('11pt "STIX Two Math"'); await document.fonts.ready;
      for (const t of document.querySelectorAll('table')) if (t.offsetWidth > t.parentNode.clientWidth / (t.closest('.cols') ? 2.1 : 1)) t.classList.add('serre');
      const boite = e => e.closest('p, td, h2');
      for (const e of document.querySelectorAll('.eq')) {
        const q = boite(e); if (e.getBoundingClientRect().width > q.clientWidth - 2) { e.innerHTML = e.dataset.coupe; const c = e.closest('.colle'); if (c) c.classList.remove('colle'); }
      }
      return [...document.querySelectorAll('math, img, table')].filter(e => { const t = e.tagName === 'TABLE'; return e.getBoundingClientRect().width > (t ? (e.closest('.cols') ? 306 : 643) : boite(e).clientWidth) + 1; }).map(e => e.textContent.slice(0, 80));
    });
    for (const t of pb) console.log('trop large', f.pdf, t);
    await p.pdf({ path: f.pdf, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: f.cor ? '<div style="font:14px Liberation Serif;width:100%;text-align:right;padding-right:2cm"><span class="pageNumber"></span></div>' : '<span></span>' });
  }
  await b.close();
})();'''
fichier = os.environ.get('POLICE_MATH')
assert fichier, 'indique la police des équations dans POLICE_MATH'
POLICE = f'@font-face {{ font-family: "STIX Two Math"; src: url(data:font/woff2;base64,{base64.b64encode(open(fichier, "rb").read()).decode()}); }}'
nums = [int(x) for x in sys.argv[2:]] or sorted(int(f.stem[4:]) for f in (sources / 'chapitres').glob('chap??.txt'))
sortie.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as t:
    liste = []
    for n in nums:
        ch = G.lire_chapitre(n)
        for cor in (False, True):
            h = f'{t}/{n}{cor}.html'; open(h, 'w', encoding='utf-8').write(page(ch, cor))
            liste.append({'html': h, 'cor': cor, 'pdf': str(sortie / f'chap{n:02d}-{"correction" if cor else "exercices"}.pdf')})
    json.dump(liste, open(f'{t}/l.json', 'w')); open(f'{t}/r.js', 'w').write(RENDU)
    subprocess.run(['node', f'{t}/r.js', f'{t}/l.json'], check=True)
print('\n'.join(G.alertes) or f'{len(liste)} PDF dans {sortie.name}/')
