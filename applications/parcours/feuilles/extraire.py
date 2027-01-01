#!/usr/bin/env python3
# Fabrique deux PDF (énoncés, correction) avec quelques exercices des feuilles Exercices-TSpe4.
# Usage : python3 applications/parcours/feuilles/extraire.py CHEMIN/Cours-TSpe CHAPITRE SORTIE "Titre 1" "Titre 2"…
#   ex. : python3 applications/parcours/feuilles/extraire.py ../Cours-TSpe 10 spe-10-sujets "Le pH d'une piscine" "L'effort musculaire"
# À relancer si ces exercices changent dans Exercices-TSpe4 (il faut LibreOffice).
import pathlib, subprocess, sys, tempfile
cours, chap, sortie, titres = pathlib.Path(sys.argv[1]).resolve(), int(sys.argv[2]), sys.argv[3], sys.argv[4:]
sys.dont_write_bytecode = True
sys.path.insert(0, str(cours / 'Exercices-TSpe4/_sources'))
import generer as G
ici = pathlib.Path(__file__).resolve().parent
simple = lambda t: t.replace('’', "'").replace('\u00a0', ' ').strip()
c = G.lire(chap)
choix = [next((e for e in c['ex'] if simple(e['titre']) == simple(t)), None) or sys.exit('Exercice introuvable : ' + t) for t in titres]
tete = lambda i, e, avant: G.par(G.runs('Sujet %d : %s' % (i, e['titre']), True).replace('</w:rPr>', '<w:u w:val="single"/></w:rPr>'), '<w:keepNext/><w:spacing w:before="%d" w:after="40"/>' % avant)
with tempfile.TemporaryDirectory() as tmp:
    # énoncés : données générales du chapitre sur toute la largeur, puis deux colonnes
    nom = 'Chapitre %d (%s) : sujets type bac' % (chap, c['titre'])
    d = G.Doc(4904, chap); x = G.boite(nom); d.large = 10204
    if c['intro']: x += d.corps(c['intro'], False)
    d.large = 4904; x += G.coupe(1, True)
    for i, e in enumerate(choix, 1): x += tete(i, e, 120) + d.corps(e['enonce'], False)
    x += '<w:sectPr><w:type w:val="continuous"/>%s<w:cols w:num="2" w:space="397"/></w:sectPr>' % G.PAGE_E
    d.ecrire('enonce', f'{tmp}/{sortie}.docx', x, nom)
    # correction : une colonne
    nom = 'Chapitre %d (%s) : correction des sujets type bac' % (chap, c['titre'])
    d = G.Doc(9638, chap); x = G.boite(nom)
    for i, e in enumerate(choix, 1): x += tete(i, e, 160) + d.corps(e['cor'], True)
    x += '<w:sectPr><w:footerReference w:type="default" r:id="rId9"/>%s<w:cols w:space="720"/></w:sectPr>' % G.PAGE_C
    d.ecrire('correction', f'{tmp}/{sortie}-correction.docx', x, nom)
    subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', str(ici), f'{tmp}/{sortie}.docx', f'{tmp}/{sortie}-correction.docx'], check=True, stdout=subprocess.DEVNULL)
print('Écrit :', f'{sortie}.pdf,', f'{sortie}-correction.pdf')
