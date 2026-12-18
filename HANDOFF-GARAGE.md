# Kart-Garage

Die Garage ist im Wartebildschirm und vor dem Solo-Start verfügbar. Es gibt je sechs Karosserien, Lackierungen, Radsätze und Heckflügel, plus sechs Sticker und «Ohne Sticker». Die Vorschau ändert sich sofort; die Auswahl wird pro Browser gespeichert. «Standard-Kart» entfernt die Auswahl. Die Extras sind rein optisch und in der eigenen 2D- und 3D-Rennansicht sichtbar.

## Technisch

- `quizkart-garage.js` baut die Oberfläche, ein zwischengespeichertes 2D-Sprite und eine lokale 3D-Karosserie aus lesbaren Formen. Keine Bild-Downloads oder Änderungen an Physik, Kollisionsabmessungen, Quiz und Power-ups.
- `quizkart-garage.css` ergänzt Touch-Ziele, responsive Vorschau und Scrollen in kurzen Wartebildschirmen. Der restliche Wartebildschirm bleibt unverändert.
- Das optionale Modul wird aus `index.html` geladen. Im Renderer ersetzt es nur das eigene Standardmodell; Spezialzustände wie Ultra behalten ihre Originalansicht. Andere Rennteilnehmende sehen das unveränderte Kart. Kein neuer Payload und kein Verkehr für kosmetische Änderungen.
- Solo und Playwright-Klassenlobby sind unabhängig von Render. Bei einem blockierten Browserspeicher bleibt das Design für das laufende Fenster erhalten.

## Tests

`node --test garage-tests/catalog.test.cjs`

`CHROME_PATH=/pfad/chromium node garage-tests/browser.test.cjs` (installierte Abhängigkeiten: `playwright-core`, `three@0.128`; für eine alternative Three-Datei `QK_THREE_JS` setzen).

Der Browsertest verwendet Chromium mit Touch und einen PeerJS-Testtransport; echtes Schul-WLAN und Safari/iPad-Hardware sind nicht Teil dieses Tests.
