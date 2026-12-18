# Quiz Kart · präziser Wandkontakt
Die vorherige Kollision behandelte das Kart als Mittelpunkt und korrigierte es anhand einzelner Punkte der Streckenmitte. Auf der Hauptstrecke nutzt der Bodenkontakt jetzt die Segmente der sichtbaren Seitenwand und berücksichtigt Breite, Nase, Lenkwinkel und Monstertruck-Format. Leichte Streifer kosten kaum Tempo; frontale Treffer bremsen deutlich. Beim Weglenken oder Rückwärtsfahren wird kein zusätzlicher Schub erzeugt.

`quizkart-wall-contact.js` wird im Browser und vom Node-Rennserver vor derselben Engine geladen. Der Testserver wurde nur um die Datei erweitert. Keine Änderung am NetLite-Codec, den Nachrichten, Streckenlayouts oder Quiz. Sprünge, Abkürzungen und ihre Einfahrten behalten die bestehende Logik. Nicht auf echten iPads gemessen.

## Tests
- `node --test wall-tests/contact.test.cjs`: beide Seiten, Randstreifen, frontal/flach, rückwärts, Monstertruck, Kurve und Rundenschluss.
- `npm --prefix race-server ci && npm --prefix race-server test`
- `CHROME_PATH=/path/to/chromium node race-server/browser.test.cjs` mit verfügbarem `playwright-core`.
