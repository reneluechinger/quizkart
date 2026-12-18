# Handoff · Flug-Abkürzungen

Überarbeitet von Mini Nonen. Den Flug-Boost gibt es weiterhin nach drei richtigen Antworten. Der aktive Schub dauert neu 4/3 Sekunden statt 4. F bzw. «Fliegen» halten, über das Infield steuern, zum Landen loslassen. Der anschliessende Sinkflug und normale Rampensprünge sind unverändert.

- `quizkart-flight-cut.js` enthält die gemeinsam genutzte Landelogik. `index.html` verwendet sie beim Klassenhost und für die lokale Vorhersage; `race-server/engine.cjs` lädt dieselbe Logik auch für den optionalen separaten Server.
- Der Fortschritt bleibt in der Luft am Absprung. Eine tatsächlich erreichte Fahrbahn kann beim Landen einen späteren Streckenabschnitt gutschreiben; Landungen in Lücken, gegen die Fahrtrichtung oder über Start/Ziel zählen nicht. Der Sprung ist auf 36 Prozent eines Umlaufs bzw. 2’800 Streckeneinheiten begrenzt, je nachdem, was kleiner ist. Übersprungene Quizpunkte werden nachgeholt. Ohne Landefläche respawnt das Kart am Absprungbereich.
- Keine zusätzlichen NetLite-Felder. Die Gastansicht rekonstruiert den Flugzustand aus Streckenindex, Position und Flughöhe. Alte Tabs laden Host und Gäste vor dem nächsten Rennen neu.

Tests: `node --test n64-tests/flight-cuts.test.cjs` prüft Treibstoff, simuliert reale Abkürzungen in Rainbow Road und Sherbet Land, prüft Landepunkt, Quizpunkte und Abbruch. Schul-WLAN und physisches iPad nicht geprüft. Rücknahme per Revert dieses separaten Commits.
