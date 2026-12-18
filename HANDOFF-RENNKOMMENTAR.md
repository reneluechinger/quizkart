# Handoff · Rennkommentar

Überarbeitet von Mini Nonen. Host und Solo finden «Rennkommentar an diesem Gerät» in den Einstellungen. Beim Einschalten ertönt ein kurzer Test. Die Kommentare melden Start, Führungswechsel, Schlussrunde, Turbo/Flug-Boost und Zieleinlauf; Ausgaben sind priorisiert und gehören nicht in eine lange Warteschlange. Kurze Einblendungen bleiben auch ohne verfügbare Stimme möglich. Gäste bekommen nicht automatisch Ton.

- `quizkart-commentary.js` beobachtet nur Spielstände, die der Host ohnehin bereits für die Anzeige berechnet. Keine Felder, Pakete, Audio-Downloads oder Sprachanfragen an einen Dienst.
- Bevorzugt wird eine **lokale** de-CH-Stimme. Sonst nimmt der Browser eine lokale deutsche Stimme, andernfalls bleibt es bei Text. Keine gesprochenen Schülernamen. Der Akzent hängt von der installierten Systemstimme ab; «Zürich» ist nicht als separat garantiertes Stimmprofil gebündelt.
- Der allgemeine Ton-Schalter gilt auch für die Sprachausgabe. Die vorhandene Rennmusik bleibt unabhängig schaltbar.
- Test: `node --test commentary-tests/commentary.test.cjs`; Browser: `CHROME_PATH=/pfad/chromium node commentary-tests/commentary.browser.cjs`. In Chromium wurde die vom Betriebssystem gemeldete Stimme per Test-Doppel geprüft. Eine echte macOS-Schweizer Stimme wurde nicht abgehört.
