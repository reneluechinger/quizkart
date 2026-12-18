# Handoff · LAN-Takt und sparsamer Host

Überarbeitet von Mini Nonen. Das Klassenrennen bleibt wie bisher im Browser; Render wird nicht verwendet.

- Ab 15 aktiven menschlichen Rennkarts sendet der Gast rund 12 statt bis zu 20 Positionshinweise pro Sekunde (Sollrate −40 % für diese Meldungen). Der Host berechnet die Physik weiter wie bisher und verschickt gleich viele NetLite-Spielstände. Kleine Rennen behalten den bisherigen Takt. Eingaben, Quiz, Power-ups und Wechsel der Rennphase behalten ihre normalen Nachrichten.
- Bei einem vollen Sendepuffer wartet das Spiel auf den nächsten frischen Positionshinweis oder Spielstand, statt mehr alte Bewegungsdaten anzuhäufen. Die Grenze wird für schnelle und zuverlässige Verbindungen getrennt angewandt. Kritische verlässliche Nachrichten, etwa Rennphasen, Quiz und Rangliste, werden nicht gefiltert.
- Der Klassenhost kann `?qkhost=light` öffnen. Nur seine Vorschau rendert dann mit ungefähr 15 FPS. Physik, Netzwerk und Bildrate der iPads ändern sich dadurch nicht. Für den Unterricht empfiehlt sich die 2D-Ansicht am Host; das Hostfenster sichtbar lassen und möglichst ein Ethernet-Kabel zum Schulnetz verwenden.
- Kein Protokollwechsel. Ohne `qkhost=light` gilt der bisherige Render-Takt am Host. `qklan=legacy` schaltet die neue Sendedrossel beim jeweiligen Browser zu Vergleichszwecken aus. Für eine Rücknahme auf GitHub ist der Commit separat revertierbar.

Tests: `node --test netlite-tests/lan-pacing.unit.test.cjs`; `netlite-tests/lan-pacing.browser.cjs` prüft 24 besetzte Plätze, 24 Positionshinweise in 2,05 Sekunden, bewusst gefüllte und wieder geleerte Fast-Puffer, Host-Sparmodus und Rennende im Browser. Die zusätzlichen 23 Sitze laufen über einen Testtransport; echtes Schul-WLAN und iPad-Hardware wurden nicht gemessen.
