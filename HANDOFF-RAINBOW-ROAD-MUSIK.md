# Quiz Kart: Rennmusik «Rainbow Road (Mario Kart 64)»

**Musik: «Rainbow Road (Mario Kart 64)» · Kenta Nagata · MIDI-Arrangement: Edgewurth.** Die bearbeitbare MIDI-Quelle liegt als `quizkart-rainbow-edgewurth.mid` bei. Das Spiel lädt ausschliesslich die gerenderte AAC-Datei `quizkart-rainbow-edgewurth.m4a`, in einer Schleife auf allen Strecken. Die Änderung betrifft nur die Musikquelle und ihre Beschriftung. Netzcode, Spielphysik und Musikbedienung bleiben unverändert.

- Die Datei wird erst benötigt, wenn während eines Rennens die Musik aktiviert ist. Verweigert der Browser die Wiedergabe, wird sie beim nächsten Tastendruck oder Antippen erneut versucht. Bei einem Lade- oder Dekodierfehler übernimmt der eingebaute Synthesizer.
- Bei einer Offline-Einzeldatei die neue M4A einbetten. Eine Audio-URL mit `quizkart-rainbow-edgewurth.m4a?v=1` im Controller darf für die Offline-Datei durch eine `data:audio/mp4;base64,`-URL ersetzt werden. MIDI muss nicht eingebettet werden.
- Alte Credits und Herkunft der bis dahin genutzten Aufnahme stehen unverändert in `HANDOFF-RENNMUSIK.md`.

## Test

- Unit: `node --test music-tests/controller.test.cjs`
- Browser: `CHROME_PATH=/pfad/zu/chromium node music-tests/browser.test.cjs` mit `playwright-core` und `three` im Node-Auflösungspfad. Erwartung: keine Audioinstanz in der Lobby, Solo auf einer anderen Strecke starten, «Rainbow Road (Mario Kart 64)» als dekodierte Audiodatei hören, aus- und einschalten. Kein iPad wurde durch den Chromium-Test abgedeckt.

Das MIDI ist die unveränderte Nutzerdatei, 12 Spuren, 960 PPQ. Der AAC-Render verwendet die vorhandene Einschleifung, rund 130,29 Sekunden, Stereo/44,1 kHz. Rendering mit FluidSynth und TimGM6mb; SoundFont selbst wird nicht ausgeliefert. Freigabe für die öffentliche Klassenlink-Version wurde vom Nutzer für diese Datei bestätigt.
