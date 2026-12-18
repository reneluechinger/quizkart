# Kalimari Desert: Zug mit zwei aktiven Übergängen | Mini Nonen

- Kalimari Desert nutzt dieselbe vermessene Gleisschleife wie vorher. Nun fährt darauf eine Lok mit zwei Wagen. Die stehende Zugdeko weicht dem bewegten Modell. 2D hat eine eigene Gleisspur und Zugdarstellung, 3D benutzt die bestehenden Gleise und dynamische Zugmodelle.
- Beide Übergänge sind tatsächliche Schnittpunkte zwischen Gleis und Strassenmittellinie. Leuchten und Hinweis warnen rund zwei Sekunden vor einer Belegung; bei freiem Übergang bleibt die Fahrphysik gleich. Während der Zug die Strasse belegt, wird das Kart beim Zufahren abgebremst und bleibt vor der Haltelinie. Zurücksetzen oder Lenken bleibt möglich. Karts, die beim Schliessen schon jenseits der Haltelinie sind, dürfen räumen. Kein Stoss, Teleport, Strafzeit oder Punktabzug.
- quizkart-kalimari-train.js enthält Gleise, Kreuzungsermittlung, Zeitmodell, Bremslogik und Renderer. Der Host und optionale LAN-Server wenden die Regel autoritativ an und akzeptieren keine Positionsmeldung, die den besetzten Übergang überspringt. Für die Vorschau wendet ein aktueller Gast dieselbe Regel an.
- Das bestehende Rennzeitfeld rt bestimmt Zug und Signal. Keine neuen Nachrichten, Fahrzeugfelder oder NetLite-Protokolländerungen. Funktioniert mit separater Uhr pro Turnier-Heat; Solo und Pause nutzen dieselbe Rennuhr. Browser und Host vor einem Rennen auf dieser Strecke neu laden. Kein fahrbarer Zugtunnel.

## Prüfen
- node --test n64-tests/kalimari-train.test.cjs prüft beide Fahrtrichtungen an beiden Übergängen, identische offene Durchfahrt mit/ohne Zug, Freigabe, Warnphase und Positionsmeldungen, und den vorhandenen NetLite-Zeitwert.
- CHROME_PATH=/pfad/chromium node n64-tests/kalimari-train.browser.cjs prüft realen Canvas2D-/Three.js-Renderer und den normalen Host-/Gastpfad mit simuliertem PeerJS-Transport. Auf echten iPads und im Schul-WLAN nicht getestet.
