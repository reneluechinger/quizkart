# Quiz Kart: 16 N64-inspirierte Strecken (Mini Nonen)

Alle 16 Rennstrecken aus [Mario Kart 64, Nintendo-Handbuch, Seite 8–9, Abschnitt «Cups»](https://www.nintendo.com/eu/media/downloads/games_8/emanuals/nintendo_8/Manual_Nintendo64_MarioKart64_EN.pdf#page=5)
sind unter ihren englischen Referenznamen im Streckenmenü auswählbar.
Die vier Battle-Arenen sind keine Rennstrecken und sind hier nicht enthalten.

Das sind selbst entworfene Runden und Kulissen, keine Portierung. Es gibt
keine Originalmodelle, Nintendo-Grafiken, Musikdateien oder nachgezeichnete
Karten im Projekt. Kalimari zeigt einen statischen Zug am Streckenrand,
Yoshi Valley ist eine eigene zusammenhängende Runde, und Rainbow Road hat
die Quiz-Kart-Leitplanke. Die Referenznamen sind keine Nintendo-Freigabe.

- Die bisherigen sechs Strecken und ihre IDs 0–5 bleiben bestehen.
  Die vier neuen Auswahlgruppen sind Mushroom, Flower, Star und Special.
- `quizkart-n64-data.js` enthält nur den kompakten Katalog aus Koordinaten,
  Farben, Standard-Hügeln und Kulissenpunkten. `quizkart-n64.js` baut
  pro Strecke höchstens vier Instanzgruppen; die props fahren nicht mit,
  haben keine Kollisionskörper und erhöhen das NetLite-Paket nicht.
- 2D verwendet dieselben Strecken und farbige Landmarken. Rainbow Road hat
  in der Neon-3D-Ansicht eine generierte farbige Fahrbahn. Keine Texturen
  oder 3D-Modelle aus dem Netz.
- NetLite-Protokoll und alle Startplätze bleiben gleich. Neue Strecken
  tragen IDs 6–21; alle Geräte vor einem Rennen auf einer neuen Strecke
  einmal neu laden. Ältere Browser-Tabs kennen diese IDs nicht.
- Veröffentlichungsziel: GitHub Pages. Render bleibt abgeschaltet.
  Der optionale lokal lauffähige Node-Rennserver kennt den Katalog ebenfalls.

## Prüfen

`node --test n64-tests/circuits.test.cjs` prüft Namen und Reihenfolge,
Splines, Abstand und Steigung, 24er-Gitter und NetLite-ID auf jeder Strecke.
`CHROME_PATH=… node n64-tests/browser.test.cjs` mit Playwright/Three.js
prüft alle Szenenwechsel im echten Browser. Ein Test auf einem physischen
Schul-iPad ist davon getrennt.
