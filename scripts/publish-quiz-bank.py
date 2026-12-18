#!/usr/bin/env python3
"""Build a public Quiz Kart snapshot from a private 'Fragen' tab CSV export."""
import argparse, csv, hashlib, json, re
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument("csv_export",type=Path)
p.add_argument("--out",type=Path,default=Path(__file__).resolve().parents[1])
a=p.parse_args()
header=["Set-ID","Fach","Thema","Frage","Antwort 1 (richtig)","Antwort 2","Antwort 3","Antwort 4","Freigabe"]
rows=[]
labels={}
questions={}
with a.csv_export.open(encoding="utf-8-sig",newline="") as f:
    data=csv.reader(f)
    if next(data,None)!=header:
        p.error("Erwartet wird der CSV-Export des Tabs Fragen mit unveränderter Kopfzeile.")
    for pos,cells in enumerate(data,2):
        if not any(x.strip() for x in cells): continue
        if len(cells)!=9: p.error(f"Zeile {pos}: Es braucht genau neun Spalten.")
        *v,flag=[c.strip() for c in cells]
        if flag.casefold() in ("","nein"): continue
        if flag.casefold()!="ja": p.error(f"Zeile {pos}: Freigabe muss Ja, Nein oder leer sein.")
        slug,subject,title,question,*answers=v
        maxima=[48,55,72,145,95,95,95,95]
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*",slug) or any(not x or len(x)>n or re.search(r"[;\x00-\x1f\x7f]",x) for x,n in zip(v,maxima)):
            p.error(f"Zeile {pos}: Ungültige Set-ID, Trennzeichen, Länge oder fehlender Text.")
        if question.startswith("#") or len(set(x.casefold() for x in answers))!=4:
            p.error(f"Zeile {pos}: Frage darf nicht mit # beginnen; vier verschiedene Antworten nötig.")
        if labels.setdefault(slug,(subject,title))!=(subject,title):
            p.error(f"Zeile {pos}: Fach und Thema müssen für dieselbe Set-ID gleich sein.")
        seen=questions.setdefault(slug,set())
        if question.casefold() in seen: p.error(f"Zeile {pos}: Doppelte Frage innerhalb eines Sets.")
        if len(seen)>=600: p.error(f"Zeile {pos}: Maximal 600 freigegebene Fragen pro Set.")
        seen.add(question.casefold());rows.append(v)
if not 1<=len(rows)<=12000:
    p.error("Ein freigegebener Stand braucht 1 bis 12000 Fragen.")
with (a.out/"quiz-bank.csv").open('w',encoding='utf-8',newline='') as f:
    csv.writer(f,lineterminator='\n').writerows([header[:-1],*rows])
bundle = "/* Generierter Freigabestand. Nur freigegebene Übungsfragen. */\nglobalThis.QuizKartBankRows = "+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+";\n"
(a.out/"quiz-bank-data.js").write_bytes(bundle.encode("utf-8"))
# A new catalogue URL prevents cached questions from a previous release.
entry = a.out / "index.html"
if entry.is_file():
    version = hashlib.sha256(bundle.encode("utf-8")).hexdigest()[:12]
    html = entry.read_bytes()
    html, count = re.subn(rb'(?<=src="\./)quiz-bank-data\.js(?:\?v=[a-zA-Z0-9-]+)?(?=")', f'quiz-bank-data.js?v={version}'.encode(), html)
    if count != 1:
        p.error("Erwartete Quizbank-Datei im HTML nicht eindeutig; Cache-URL prüfen.")
    entry.write_bytes(html)

print(len(rows),"freigegebene Übungsfragen aus",len(questions),"Sets")
