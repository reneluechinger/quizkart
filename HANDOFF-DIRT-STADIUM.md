# Quiz Kart · Dust Bowl Arena
Neue Originalstrecke auf Basis von `4a50e669c4aa7dad07867e0797e98c432fc6604b`. Eigenes Layout und eigene prozedurale Ausstattung: Stampflehm mit Reifenspuren, drei Bodenwellen, zwei native Sprungrampen, Rückgerade mit Höhenkuppe, Tribünen und Stadionlichtmasten im Abendlicht. Keine fremden Modelle oder Texturen. Die Hauptroute bleibt befahrbar; kein Pflichtsprung über eine Lücke.

- Auswahl: **Dust Bowl Arena (mittel)**. Daten und Ausstattung in `quizkart-dirt-stadium.js`; Gefälle, Rampen, Quiz-Tore und Gegner verwenden die vorhandene Spiel-Engine. Kursindex **5** ist angehängt. Die bisherigen Kurse 0–4 bleiben unverändert. Hosts und Gäste sollen bei diesem neuen Kurs alle die Seite neu laden: alte Spielstände im Browser kennen Index 5 nicht.
- 3D-Deko ist statisch (6 Geometrie-/Material-Batches plus Anzeigetafel), ohne dynamische Lichter, neue Renderpasses oder Asset-Downloads. In 2D bleiben Strecke, Tor- und Sprung-Markierungen spielbar; keine 3D-Tribünen.
- Keine Änderung an NetLite-Codec, Protokoll, Nachrichtengrössen, Taktung, Reconciliation oder den Physikregeln. `netlite-tests/browser.test.cjs` ergänzt nur Testserver und optionale Kurswahl.
- Weiterarbeit: Trackpunkte der vorgegebenen Skalierung überlassen. Erst den Geometrietest laufen lassen, dann mit echten Geräten testen. Deko ausserhalb der Fahrwege halten. In `index.html` wurden nur fünf eindeutige Einfüge-/Ersatzstellen berührt.
- Rollback: diesen Kurs-Commit rückgängig machen, keine anderen Spiel-Updates zurücksetzen.

## Tests
```sh
npm install --no-save playwright-core three@0.128.0 peerjs@1.5.4
CHROME_PATH=/path/to/chromium node stadium-tests/browser.test.cjs
CHROME_PATH=/path/to/chromium QK_TRACK=5 node netlite-tests/browser.test.cjs
node --test netlite-tests/codec.test.cjs render-sync-tests/render-sync.test.cjs
```
Chromium mit WebGL und iPad-ähnlicher Fenstergrösse ist kein echter iPad/Safari-Test. In Multiplayer-Tests ist PeerJS-Transport simuliert.
