# Quiz Kart · Streckendeko für die 16 N64-inspirierten Kurse

Alle Objekte sind neu aus einfachen 3D-Formen modelliert. Keine übernommenen Nintendo-Modelle, Texturen, Schriften, Logos oder Spielfiguren. Die Videovorlage diente als Referenz für Landschaft, Farbwirkung und erkennbare Motive.

- **Mushroom:** farbige Stadionsitze, Scheune und Weidetiere, Strandlagune und Palmendächer, Wüstenmesas und ein stehender Zug neben der Fahrbahn.
- **Flower:** beleuchtete Strassenfronten und stehende Lieferwagen, Schneehauben und Schneemänner, geschichtete Canyonfelsen und die rot-gelbe Tribüne.
- **Star:** Erd-Stadiontribünen und Flutlichtmasten, Eisblöcke und Pinguine, gemauerte Gartenschlösser und Springbrunnen, Zinnen und glühende Lavabecken.
- **Special:** dichteres Blätterdach, Felswände und geflecktes Ei, Steghütte und Laternen, farbige Sternumrisse.

Statische Deko, keine Kollisionskörper. Keine Änderung an Strecken, Spielregeln, Netzcode, Rennmusik, Seitenaufbau oder externen Downloads. `quizkart-n64.js` modelliert je Kurs nur seine aktiven Objekte, ordnet sie nach Grundgeometrie und verwendet je Grundform genau einen gemeinsamen Draw Call. Zweidimensionale Version mit gezeichneten Symbolformen. Die bestehenden Positionen bleiben erhalten; bei engen Stellen skaliert der Aufbau die individuellen Modelle herunter, damit die visuelle Fahrbahn frei bleibt.

`node --test n64-tests/landmarks.test.cjs` nutzt Three.js 0.128 und prüft jedes Modell-Vertex gegen die vom Spiel berechneten Fahrbahnpunkte. In der geprüften Fassung: 1–5 zusätzliche Draw Calls, höchstens 4 632 Dreiecke für die gesamte Deko eines Kurses. `CHROME_PATH=/path/to/chromium node n64-tests/browser.test.cjs` prüft alle 16 Kurse im Spielfenster, inklusive der 2D-Ansicht. Kein gemessenes Framerate-Versprechen für echte iPads oder den Klassenbetrieb.
