# Quiz Kart: zuverlässiger Rundenwechsel im GitHub-Hostmodus

## Was Mini Nonen geändert hat
- Der normale PeerJS-Host liefert pro Wechsel des Spielzustands (z. B. Rangliste → Countdown → Rennen) den ersten vorhandenen Snapshot über den zuverlässigen Kanal. Normale Bewegungs-Snapshots laufen unverändert über den schnellen Kanal.
- Neu beigetretene oder wiederverbundene Gäste bekommen nach der Spielerliste unmittelbar einen zuverlässig zugestellten Snapshot. Der Host verwendet dieselbe fortlaufende Snapshot-Nummerierung. Bereits ausgewertete ältere Zustände werden vom vorhandenen Frische-Check weiterhin verworfen.
- Die echten Schlussranglisten bleiben erhalten. Das Datenformat, NetLite, Platzvergabe, Kollisionen und Spiellogik wurden nicht geändert.

## Test
- `netlite-tests/round-transition.test.cjs`: Unterdrückt absichtlich die schnellen Pakete beim Wechsel von der Schlussrangliste zum Countdown. Prüft die Schliessung der alten Rangliste mit aktuellem und älterem Gast sowie den nächsten Rennstart für einen neu und einen erneut beigetretenen Gast.
- Browser-Test mit simuliertem PeerJS-Transport. Keine Messung im Schul-WLAN.
