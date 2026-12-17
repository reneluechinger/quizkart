# Quiz Kart · Neon Cup
Grafische Überarbeitung von Mini Nonen, 17. Dezember 2026. Basis: NetLite auf `main`, `dfc0b5a408624375942a3354879f2f5fb1e92dcf`. Das ist das Quiz-Kart-Repository, nicht NonenKart und nicht das ältere «Quiz-Kart Apex»-HTML.

## Sichtbare Änderungen
- Eigene Vektor-Illustration und neue Lobby, konsistenter Renn-HUD, Quizdialog, Ergebnisse und Lehrpersonen-Panel.
- Thematische Streckenpaletten, prozeduraler Panorama-Himmel, asphaltierte Fahrbahn und Boden mit statischer Textur. Neue Start-, Namens- und Item-Texturen.
- Glänzende Karosserie und Details aus denselben Kart-Mesh-Batches. Keine zusätzlichen Kart-Draw-Calls, dynamischen Lichter oder Posteffekte.
- Touch-Tasten skalieren mit der tatsächlichen Breite der Rennansicht; auf schmalen Hochformat-Handys liegt das Host-Panel unterhalb der Strecke. «Bewegung reduzieren» respektiert.

## Technische Grenzen und Weiterarbeit
- `quizkart-apex.css`, `quizkart-apex.js` und `quizkart-apex-poster.svg` sind das lesbare Grafikpaket. Die Dateinamen sind intern; im Spiel heisst das Design **Neon Cup**.
- `index.html` lädt diese Dateien und ruft Grafikfunktionen nur beim Aufbau der Szene, des Karts oder einer Textur auf. Kein neuer Frame-Timer, kein neuer Renderpass. Die originale adaptive Qualitätsstufe, Auflösung, Licht-/Schattenstruktur und 2D-Ansicht bleiben in Betrieb. Der Original-Renderer entsorgt Asphalt- und Bodentexturen beim Wechsel der Strecke; das Grafikpaket hält jeweils nur den aktiven Himmel.
- Der NetLite-Codec `quizkart-netlite.js`, Spieler- und Physiklogik, Tickraten, PeerJS, Verbindungsaufbau, Nachrichtenformate und Kanalwahl sind unverändert. Nur der lokale Testserver in `netlite-tests/browser.test.cjs` liefert die neuen Dateien korrekt aus.
- Vergleich ohne Grafik-Änderung: `?qklook=classic`. Der Schalter `?qknet=legacy` ist unabhängig. Beide einschalten: `?qklook=classic&qknet=legacy`.
- Für Claude: Künftige Änderungen bevorzugt in den separaten Grafikdateien vornehmen. Laufzeit-Code nicht neu obfuskieren. Bei Änderungen an den visuellen Aufrufen prüfen, dass die NetLite-Tests unverändert erfolgreich bleiben.
- Vor einer breiten Klassennutzung mit echten iPads im Schul-WLAN kurz A/B testen. Browser-Emulation verifiziert weder Safari/iPadOS noch die tatsächliche Klassenlast.

## Prüfungen
```sh
node --test netlite-tests/codec.test.cjs
npm install --no-save playwright-core three@0.128.0 peerjs@1.5.4
CHROME_PATH=/pfad/zu/chromium node netlite-tests/browser.test.cjs
CHROME_PATH=/pfad/zu/chromium FILES=/pfad/zu/aufnahmen node graphics-tests/visual-smoke.cjs
```
Die Tests verwenden lokal bereitgestellte, versionierte Bibliotheken; die echte App lädt weiterhin dieselben Three.js- und PeerJS-Versionen wie vor der Überarbeitung. Die Multiplayer-Testumgebung simuliert den PeerJS-Transport; WebGL wird im visuellen Test tatsächlich verwendet.
