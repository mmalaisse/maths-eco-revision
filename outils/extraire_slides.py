"""Convertit les PDF du cours en images pour les afficher à côté des fiches.

    python outils/extraire_slides.py [dossier_des_pdf]      (par défaut : Téléchargements)

Les images vont dans slides/, un dossier volontairement exclu de Git : les slides appartiennent au professeur.
Nécessite PyMuPDF : pip install pymupdf
"""
import json, sys
from pathlib import Path
import pymupdf

PDF = {"c1": "Chapitre1 *.pdf", "c2": "Chapitre2 *.pdf", "c3": "Chapitre3 *.pdf", "c4bis": "Chapitre4.pdf", "c5bis": "Chapitre5.pdf",
       "c6": "Chapitre6 *.pdf", "c7": "Chapitre7 *.pdf", "c8": "Chapitre8 *.pdf", "c9": "Chapitre9 *.pdf"}
source = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / "Downloads"
sortie = Path(__file__).resolve().parent.parent / "slides"
sortie.mkdir(exist_ok=True)
faits = {}
for cle, motif in PDF.items():
    trouve = sorted(source.glob(motif))
    if not trouve:
        print(f"{cle} : aucun fichier « {motif} » dans {source}")
        continue
    with pymupdf.open(trouve[0]) as doc:
        for i, page in enumerate(doc, 1):
            page.get_pixmap(matrix=pymupdf.Matrix(2.6, 2.6)).pil_save(sortie / f"{cle}-{i}.webp", quality=82)
        faits[cle] = len(doc)
    print(f"{cle} : {faits[cle]} slides")
(sortie / "index.json").write_text(json.dumps(faits), encoding="utf-8")
