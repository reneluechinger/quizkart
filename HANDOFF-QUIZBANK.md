# Quiz Kart · Zentrale Übungsfragen
Überarbeitung: Mini Nonen, 17. Dezember 2026. Basis: Neon Cup `96da0b581eea46fbdd3f6b43f256f567a03532de`.

- **Lernende:** Im Startmenü unter «Üben nach Thema» ein Set wählen und ohne Anmeldung gegen Bots fahren. Einzelne Sets haben teilbare Links (`?set=mechanik-hebel`). Der Katalog erfasst keine Namen oder Lernstände.
- **Lehrperson:** Der gleiche Katalog erscheint im Host-Panel unter «Fragenset». «Fragen bearbeiten» bietet eine lokale Kopie an, ohne den öffentlichen Katalog zu ändern. Eigene Fragensets bleiben lokal erhalten.
- **Pflege:** Das zentrale Google Sheet «Quiz Kart – Zentrale Übungsfragen» bleibt privat. Der öffentliche Stand ist ein versionierter Export des Tabs «Fragen», ausschliesslich mit `Freigabe=Ja`. Anpassungen im Sheet sind erst nach einer Veröffentlichung im Spiel. Die Lehrperson kann Mini Nonen mit «Quizbank veröffentlichen» beauftragen. Für einen manuellen Release jeweils nur diesen Tab als CSV exportieren, `python3 scripts/publish-quiz-bank.py DATEI.csv` ausführen, Änderungen prüfen und `quiz-bank-data.js` plus `quiz-bank.csv` und `index.html` committen. Niemals den privaten Export oder unveröffentlichte Fragen ins Repository legen.
- **Trennung:** Keine Schüler- oder Prüfungsdaten in den öffentlichen Stand aufnehmen. LU16-Aufgaben aus der Lernstandsapp sind nicht Teil von Quiz Kart. Die richtige Antwort steht in der Datenpflege an erster Stelle; das bestehende Rennspiel mischt die Positionen.
- **Technik:** `quiz-bank.js` validiert den gebündelten öffentlichen Katalog und bindet ihn vor Rennstart an die bestehende Fragenlogik. Kein Sheet-Zugriff vom Schülergerät, keine neue laufende Netzwerkverbindung, keine Änderung am NetLite-Codec oder am Fahrmodell. Fehlt das Grafik-/Katalogmodul, funktioniert das normale Solo- und Host-Menü wie bisher.

Der Publisher setzt die Cache-URL in `index.html` anhand des Fragebestands. Entfernte Sets werden nicht mit dem alten Katalog zusammengeführt. Änderungen im privaten Sheet selbst bleiben davon unberührt.

## Prüfung
`node --test quizbank-tests/catalog.test.cjs netlite-tests/codec.test.cjs`; der Chromium-Test `quizbank-tests/browser.test.cjs` prüft den Themenlink und Solo-Start, Auswahl im Host und lokale Kopie. Der Browser-Test benötigt die gleichen lokalen Testabhängigkeiten wie der Neon-Cup-Test.
