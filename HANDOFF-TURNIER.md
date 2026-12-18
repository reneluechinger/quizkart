# Quiz Kart: Turniermodus (Mini Nonen)

## Spielen

Am **Rennserver-Link** als Lehrperson einen Raum eröffnen. Alle treten mit
demselben Link oder Code bei. **Turnier** vor dem Start auswählen. Ein Turnier hat
4 bis 24 menschliche Karts; Bot-Einstellungen gelten nur für normale Rennen.
Strecke, Gruppendauer, Fragenset oder «Nur Power-ups» kommen aus den
normalen Renneinstellungen. Die K.-o.-Duelle gehen über zwei Runden (maximal
drei Rennminuten); die Lehrperson kann alle Wertungsläufe auch gemeinsam per «Beenden»
abschliessen und nach dem aktuellen Stand werten.

- Vierergruppen, bei nicht durch vier teilbaren Zahlen möglichst ausgeglichen
  (z.B. 22 → 4/4/4/4/3/3; 5 → 3/2).
- Top 2 qualifizieren sich. Gruppe A: Platz 1 gegen B: Platz 2 und umgekehrt.
  Bei einer ungeraden Zahl von Gruppen werden die letzten drei überkreuz
  zyklisch gepaart; bei nur einer Vierergruppe fahren die Top 2 direkt das Finale.
- Die Lehrperson klickt nach den Wertungsläufen **Nächste Runde**.
  Ein Freilos geht bei ungerader Zahl der Verbliebenen zuerst an jemanden
  ohne früheres Freilos, dann nach Gruppenrang. Für Freilos-Fahrende läuft ein
  eigener Übungslauf, der nicht gewertet wird.
- Alle Ausgeschiedenen fahren im selben parallelen Loser-Bracket. Neu
  Ausgeschiedene steigen direkt ein. Späte Gäste zum laufenden Turnier
  werden ebenfalls dort einsortiert, so dass der Siegerbaum unverändert bleibt.
- Die Lehrperson kann per Match-Knopf zwischen Beameransichten wechseln;
  die Gäste wechseln nur, wenn die Siegerbaumrunde tatsächlich wechselt.

## Umsetzung/Test

Der Node-Rennserver sendet jeder unabhängigen Engine nur ihre Teilnehmer.
Getrennter Trackzustand pro Wertungslauf; stabile Kart-ID für Gäste beim
Wechsel und Wiederbeitritt. Der Sender nutzt den bestehenden NetLite-Codec.
Der Host des öffentlichen Servers läuft weiter, wenn nur sein Beamer-Tab
verloren geht. Turnierdaten bleiben im RAM und verschwinden bei einem Deploy.
GitHub Pages bleibt im bisherigen Modus und hat kein Turnier-Menü.

`npm --prefix race-server test`: unter anderem ein komplettes Turnier mit
24 echten WebSockets, Kart-Rejoin, getrennten Vierergruppen, gemeinsamem
Loser-Bracket, Freilos und einem Final-Sieger. Die Bracket-Tests prüfen
Teilnehmerzahlen 4 bis 24. Browser-UI: `node race-server/tournament.browser.cjs`
(mit Chromium/Playwright).
