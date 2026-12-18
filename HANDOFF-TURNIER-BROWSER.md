# Quiz Kart · Turnier im normalen Browser-Raum
Im normalen [Quiz Kart](https://reneluechinger.github.io/quizkart/) «Hosten» auswählen, mindestens vier Personen beitreten lassen und **Turnier** neben «Rennen starten» anhaken. Kein Rennserver, kein separater Link, kein Login. Der Host-Tab bleibt offen. Streckenauswahl und Fragenset oder «Nur Power-ups» gelten für alle Läufe; Bots nehmen nicht am Turnier teil.

- Die Gruppen fahren gleichzeitig, normalerweise zu viert. Bei Restzahlen so gleich gross wie möglich. Die ersten zwei fahren überkreuz weiter. Falls nur eine Gruppe vorhanden ist, fahren ihre beiden Bestplatzierten direkt das Finale.
- Über **Nächste Runde** nach Abschluss aller Wertungsläufe fortfahren. **Wertungsläufe beenden** wertet den aktuellen Stand aller Wertungsläufe. Gruppen folgen der Einstellung im Startmenü und sind spätestens nach vier Rennminuten bzw. der gewählten längeren Zeit zu Ende, K.-o.-Duelle gehen über zwei Runden oder maximal drei Rennminuten.
- Ausgeschiedene und spät Einsteigende fahren zusammen im **Loser-Bracket** weiter. Ein laufender Wertungslauf bleibt beim Wiederverbinden reserviert. Freilose dürfen in einem separaten Übungslauf fahren.
- Der Host kann zwischen Läufen umschalten, solange er nicht selbst mitfährt. Ein mitfahrender Host bleibt in seinem eigenen Lauf.
- Vor dem ersten Start alle Tabs neu laden, damit auch Gäste die Gruppen- und Finalhinweise sehen.

## Technik
`quizkart-tournament-peer.js` verwaltet je Lauf eine bestehende Engine und hält Peer-Verbindungen, Raumcode und Teilnehmerliste in der ursprünglichen Host-Engine. Alle Läufe benutzen dieselbe Strecke, weil die Browser-Engine die Track-Daten im Tab teilt. Snapshots gehen in unveränderter Taktung und mit ursprünglichem NetLite/JSON-Format nur an den jeweiligen Lauf. Die Zusatzmeldung `qkPeerTournament` wird zuverlässig gesendet, leert alte Anzeigezustände beim Wechsel und beeinflusst die Physik nicht. Der normale Modus bleibt der Standard. Keine Änderung an Render oder seiner Integration.

## Prüfungen
`QK_TOURNAMENT=1 CHROME_PATH=/path/to/chromium node netlite-tests/browser.test.cjs` (Playwright-Core, Three.js 0.128.0; simulierte PeerJS-Verbindungen, echter Browser) prüft neun reguläre Gäste, drei isolierte Gruppen, Nachzügler, drei Duelle, gemeinsames Trostrennen, Freilos, Finale, Sieger und Rückkehr in die Lobby. Ohne `QK_TOURNAMENT` läuft das vorhandene NetLite-Browserszenario. Kein echter Schul-WLAN- oder Safari/iPad-Test.
