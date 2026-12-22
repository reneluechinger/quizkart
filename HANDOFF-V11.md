# Quiz-Kart v11 · 21./22. Dezember 2026 · überarbeitet mit Claude

## Geändert
- **Spielkern**: Die String-Verschleierung im Inline-Skript von `index.html` ist entfernt (Namen bleiben unleserlich, Code komprimiert). Sie rief bei jedem Eigenschaftszugriff eine Funktion auf. Gemessen mit 24 Karts in Node: vorher 3,4 bis 9,4 ms pro Rechenschritt, nachher 0,4 bis 0,7 ms. **Nicht wieder einbauen.**
- **Panorama**: Der alte Farbverlauf-Himmel überdeckte die Panoramen aus `quizkart-apex.js`. Er wird nur noch gezeichnet, wenn kein Panorama vorhanden ist.
- **Kamera**: bleibt unter Brücken unter der Fahrbahnplatte (`qkRoof`).
- **Partikel, Fragenboxen, Namensschilder**: weiche Staubwolken, farbige Boxen, Schilder werden aus der Nähe kleiner.
- **Beitritt**: QR-Code und Link `?raum=CODE` (`quizkart-join.js`). Der Code wird nach dem Lesen aus der Adresse entfernt.
- **Solo**: Panel blendet sich beim Start aus und nach dem Rennen wieder ein, «Nochmals fahren» in der Rangliste.
- **Touch-Ansicht**: Top 3, Knöpfe und Meldungen überdecken sich nicht mehr (`quizkart-polish.css`).
- **Bibliotheken**: three.js, PeerJS und QR-Code liegen in `vendor/`. unpkg.com wird nicht mehr gebraucht. Die Vermittlung über 0.peerjs.com bleibt.

## Unverändert
Fahrphysik, Strecken, Fragen, Punkte, Netzprotokoll und Gamemaster-Code.

## Tests
Die Einstiegspunkte der Tests sind an den komprimierten Kern angepasst. Drei veraltete Erwartungen sind nachgeführt: Rampe DK's Jungle Parkway, breitere Fahrbahn, Landung nach der Ziellinie. Echte iPads und das Schul-WLAN wurden nicht geprüft.

## Weiterarbeiten (Nachtrag 22. Dezember 2026)
Keine Verschleierung mehr. Änderungen am Spielkern in `src/quizkart-core.js` machen, dann `node src/build.cjs` ausführen. Beides zusammen committen. Die Rennmelodie bleibt.
