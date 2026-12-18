# Handoff · Lautstärke für Musik und Kommentator

Überarbeitet von Mini Nonen. Im Host- und Solo-Panel stehen unter dem Rennkommentar zwei Regler von 0 bis 100 Prozent. Beide Einstellungen werden separat im lokalen Browser gemerkt. Die Musik reagiert live, der Kommentar ab der nächsten Ansage; 0 Prozent beendet eine laufende Ansage. Die bisherigen Ein/Aus-Schalter bleiben unabhängig.

Der Musikregler passt die Lautstärke der aufgenommenen Schleife an, mit eigenem Web-Audio-Gain als Rückfall, wenn ein Gerät keine Lautstärke am Medienelement erlaubt. Der alte Synthesizer bleibt als Audio-Fallback mit direktem Gain. Keine Änderung an Raumverbindung, Snapshots, Physik oder Schülergeräten.

Tests: `node --test commentary-tests/commentary.test.cjs music-tests/controller.test.cjs`; Browser-Smoke über `commentary-tests/commentary.browser.cjs` und `music-tests/browser.test.cjs` mit realer Musikschleife, unterschiedlicher Reglerstellung und lokaler Teststimme. Für eine echte Schweizer Aussprache benötigt der Host eine lokale de-CH-Systemstimme.
