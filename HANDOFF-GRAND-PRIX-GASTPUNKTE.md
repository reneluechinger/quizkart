# Quiz Kart: Grand-Prix-Punkte für Gäste

Teilnehmende sehen nach jedem Grand-Prix-Rennen automatisch die Serienwertung mit Rang, R1 bis R4 und Gesamtpunkten. Sie können zum Einzelresultat zurück und die Tabelle erneut öffnen. Ab Rennen 2 ist der bereits gewertete Stand auch im laufenden Rennen über einen eigenen Button abrufbar. Das laufende Rennen gibt erst im Resultat Punkte. Nur der Host kann weiterschalten.

Die Gastwertung liegt ausserhalb der Stage-Ebene des Einzelresultats und bleibt so über den üblichen Spiel-Overlays erreichbar. Der Live-Stand liegt beim Öffnen seitlich und schliesst beim nächsten Rundensignal automatisch. Wer neu oder erneut beitritt, bekommt den aktuellen Stand mit dem normalen Grand-Prix-Kontrollsignal. Die Daten werden ausschliesslich beim Start, im Resultat oder beim Beitritt zuverlässig übertragen. Kein zusätzlicher Takt, keine Änderung an NetLite, Positionsdaten, LAN-Pacing oder Wertungsregeln.

Prüfen: `node --test netlite-tests/grand-prix*.test.cjs`. Browser-Smoke: `CHROME_PATH=/pfad/zu/chromium node netlite-tests/grand-prix-guest.browser.cjs` mit Playwright im Node-Modulpfad. Host und Gast sind separate Browserseiten; PeerJS-Transport wird im Test simuliert. Ein echtes iPad im Schul-WLAN ist nicht Bestandteil dieses Tests.
