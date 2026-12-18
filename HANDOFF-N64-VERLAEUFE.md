# Quiz Kart: N64-Streckenverläufe (Mini Nonen)

Alle 16 N64-Hauptrunden wurden anhand der [Nintendo-Draufsichten, S. 25–33](https://www.videogamemanual.com/n64/Mario%20Kart%2064%20%28USA%29.pdf#page=27)
und der [geometrischen Streckenreferenzen der Decompilation](https://github.com/n64decomp/mk64/tree/58cfcb022e10f83bc3b889d7e97508cae6837098/courses)
angenähert. Als dritter Abgleich diente das vom Besitzer in Space bereitgestellte Video «Mario Kart 64 - Full Game 100% Walkthrough.mp4» (62:23). Verglichen wurden Rennbilder und Minikarten bei 01:00, 04:00, 06:00, 09:00, 14:00, 17:00, 20:00, 23:00, 28:00, 32:00, 35:00, 39:00, 43:00, 47:00, 50:00 und 53:00. Das Video und seine Bilder sind nicht Teil des Repositorys.

- Startbereich und Fahrtrichtung orientieren sich an der Hauptstrecke. Die Draufsichten können anders gedreht sein. Die Daten wurden proportional in den vorhandenen Spielfeldrahmen eingepasst und in Quiz-Kart-Kontrollpunkte und geglättete Höhenprofile umgesetzt. Eng anliegende Abschnitte auf gleicher Höhe leicht entzerrt; Überführungen bleiben höhengetrennt.
- Yoshi Valley bleibt eine gültige Hauptrunde ohne komplettes Wegenetz; auch auf anderen Kursen keine Original-Abkürzungen oder beweglichen Hindernisse nachgebaut. Keine Nintendo-Modelle, Originaltexturen, Musikdateien oder Kartenbilder übernommen.
- IDs 0–5 bleiben unverändert; IDs 6–21 sind dieselben wie zuvor, aber mit neuer Geometrie. **Host und alle Gäste müssen vor dem Rennen aktualisieren**. Alte Tabs würden dieselbe Strecken-ID anders interpretieren. PeerJS und NetLite bleiben unverändert.
- Der Streckenkatalog und die vorhandene Kulisse bleiben leicht: je Strecke ein kompakter Höhenverlauf, vorhandene Deko verschoben, kein zusätzliches Asset im Rennbetrieb und unveränderte Paketstruktur. Physische Schulgeräte wurden nicht getestet.
- Tests: `node --test n64-tests/circuits.test.cjs` prüft Fahrbahnbreite, Steigung, Überführungen mit lokaler Zuordnung, 24er-Starts und NetLite. `n64-tests/browser.test.cjs` prüft Browser-Szenenwechsel. Turnierwechsel separat: [HANDOFF-TURNIER-STRECKENWECHSEL.md](HANDOFF-TURNIER-STRECKENWECHSEL.md).
