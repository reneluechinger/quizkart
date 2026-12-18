# Quiz Kart: zufällige Strecke je Turnierrunde

Mini Nonen hat die Streckenwahl im Browser-/GitHub-Hostmodus angepasst:
- Die Gruppenphase startet auf der im Hostmenü gewählten Strecke.
- Jede weitere Turnierrunde zieht einmal zentral eine verfügbare Strecke. In einem Durchlauf werden die Strecken nicht wiederholt; nach dem Leeren des Pools kommt die zuletzt gespielte Strecke nicht sofort erneut. Eine einzige verfügbare Strecke bleibt spielbar.
- Alle Duelle einer Runde und das Loser-Bracket teilen dieselbe Strecke. «Nächste Runde» startet auch im Loser-Bracket einen neuen Lauf. Das ist notwendig, weil die Stock-Engine die Streckengeometrie zwischen den parallelen Heats auf dem Host teilt. Die Bracket-Zuordnung und das Spieler-Token bleiben erhalten.
- Die Hostanzeige nennt die aktive Turnierstrecke. Gäste bekommen die Strecke über das bestehende Snapshot-Feld `tr`. Beim Wiedereinstieg erhalten sie die zuverlässige Startansicht ihres laufenden Heats. NetLite, Rangberechnung und normaler Rennmodus unverändert.
- Der Cache-Key des Turnier-Adapters wurde hochgezählt. Bei einem Versionswechsel Host neu laden.

Tests:
- `node --test netlite-tests/tournament-courses.unit.test.cjs`: Streckendeck, Filter und Grenzfälle.
- `node netlite-tests/tournament-courses.test.cjs`: echte Browseransichten (2D und 3D), acht Turnierplätze, je eine gemeinsame Strecke pro Runde, Wiedereinstieg, Spätbeitritt und NetLite. PeerJS-Transport simuliert, kein Test auf echten iPads.
