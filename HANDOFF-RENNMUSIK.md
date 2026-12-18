# Quiz Kart: Rennmusik «Rainbow Road (MKU)»

Musik: **«Rainbow Road (MKU)» von [David Morse](https://djm.wtf)**. Audio aus der vom Besitzer für dieses Projekt bereitgestellten Datei, ohne Videospur; AAC/M4A für Safari, auf Hintergrundlautstärke gebracht. Name und Link stehen neben dem Musikschalter in den Einstellungen.

- Auf allen Strecken die gleiche lokale Musikquelle; Musikschalter, Ton aus, Rennpause und bestehende Vorgaben greifen weiterhin. Kein Auftakt in der Lobby. Wird die Wiedergabe vom Browser blockiert, versucht der nächste Tastendruck oder Tipp sie erneut.
- Datei wird erst bei aktivierter Musik im Rennen geöffnet. Keine Audio-Daten über PeerJS, keine Änderungen an NetLite. Bei einem nicht unterstützten Format oder einer fehlenden Datei kommt der bestehende Synthesizer zum Einsatz.
- `node --test music-tests/controller.test.cjs` prüft optionales Laden, Stummschaltung, Browser-Wiedergabesperre und Rückfall.
