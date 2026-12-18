# Sechs Rennskins für die Kart-Garage

**Laguna GT**, **Glutkeil**, **Sandsturm**, **Mint 72**, **Nachtfalke** und **Eiskomet** sind komplette Kombinationen aus Karosserie, Lackierung, Rädern, Heckflügel und Sticker. Nach der Auswahl bleibt jedes einzelne Teil austauschbar. Die Auswahl erscheint schon in der seitlichen Showroom-Vorschau und bleibt lokal gespeichert. «Standard-Kart» schaltet auf das unveränderte Serienmodell zurück.

- Die Lacke haben unterschiedliche Streifen und Formen, nicht nur andere Farben. Die 2D-Ansicht und die auf der 3D-Karosserie liegende Textur verwenden dieselbe Zeichenfunktion.
- Der Showroom zeichnet statisch in den vorhandenen Canvas. Er braucht weder einen zweiten WebGL-Renderer noch externe Bilder.
- Die 3D-Räder erhielten Speichen, das Kart einen Helm mit Visier, Front- und Hecklichter, Auspuff und neue Flügel-Akzente. Teile mit gleichem Material werden vor dem Rendern zusammengefasst. In der getesteten Kombination braucht das lokale Kartmodell höchstens zehn Meshes.
- Unverändert: gespeichertes Auswahlformat, Multiplayer-Daten, Physik, Trefferfläche und Standardmodell. Andere Spieler sehen nach wie vor das Standardmodell.
- Die Garage lädt jetzt die Skript- und CSS-Version `?v=2`; sonst keine Änderungen in `index.html`.

## Prüfung

- `node --test garage-tests/catalog.test.cjs` (drei Tests).
- `CHROME_PATH=/pfad/zu/chromium node garage-tests/browser.test.cjs`: sechs unterschiedliche Vorschauen, Auswahl und Teilwechsel, Klassenlobby hoch/quer im Touch-Modus, 2D- und 3D-Rennen, lokale Speicherung und Reset. Der gemockte PeerJS-Transport sah keine kosmetikbedingte Nachricht.
- Kein Test auf echter iPad-Hardware oder im Schul-WLAN.
