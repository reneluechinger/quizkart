# Quiz Kart · Nur Power-ups
Im gemeinsamen Startpanel für den Solo- und Lehrpersonenmodus unter **Quiz und Power-ups** auswählbar. In diesem Modus liefert ein durchfahrenes Item-Feld direkt ein aktiviertes Power-up, ohne Frage oder Quiz-Cooldown. Eine bereits gehaltene Ausrüstung bleibt bestehen. Ein Wechsel zurück aktiviert das zuletzt gewählte Fragenset wieder.

Keine neue Nachricht oder Schemaänderung: Ein Rennen startet wie bisher mit der Fragenliste, hier absichtlich leer, und Quiz-Cooldown 0. Der Node-Rennserver lässt den Wert 0 nur mit leerer Liste zu. Auf einer älteren Node-Instanz bleibt der Modus ebenfalls ohne Fragen, aber mit dem dort noch kleinstmöglichen Cooldown. NetLite, Rennende, Fragenbank, Power-up-Auswahl und die bisherige Quiz-Voreinstellung bleiben unverändert.

Tests: `npm --prefix race-server test` prüft direkte Ausgabe eines zugelassenen Power-ups bei unverändertem Tempo und die bisherige Quiz-Unterbrechung. Der Test `QK_POWER_ONLY=1 CHROME_PATH=/path/to/chromium node race-server/browser.test.cjs` fährt in Solo und im echten lokalen WebSocket-Rennen über ein Item-Feld. Der Default-Test läuft ohne die Umgebungsvariable.
