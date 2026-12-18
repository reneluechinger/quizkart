# Quiz Kart: 24 Startplätze

Mini Nonen · 18. Dezember 2026

- Ein Rennen hat insgesamt 24 Karts. Die Lehrperson braucht nur dann einen Platz, wenn «Selbst mitfahren» eingeschaltet ist. Für 24 Lernende: Lehrperson beobachtet, Bots auf 0. Bei 23 Lernenden kann die Lehrperson mitfahren.
- Geändert: Zulassung, Startfeld in 2D/3D, Bot-Obergrenze und NetLite-Decoder. Es gibt keinen Backend- oder Hosting-Wechsel.
- NetLite behält Byteformat und Versionsnummer. Nur Clients, die 24 Plätze beim Verbindungsaufbau ankündigen, erhalten über 20 Karts binär. Ältere Clients erhalten dann JSON auf dem gleichen schnellen Kanal. Frisch laden spart diesen Mehrverkehr. Das Karts-Limit des alten Hosts bleibt unverändert.
- Browserprüfung mit `QK_CLASSROOM=1 node netlite-tests/browser.test.cjs` (Chromium, simulierte PeerJS-Verbindungen, 3 UI-Clients und 21 synthetische Gäste). Ohne Variable bleibt die 20er Regression lauffähig. Dazu `node --test netlite-tests/codec.test.cjs`.
- Tests im Browser ersetzen weder einen Lasttest mit echten iPads noch ein Rennen im Schul-WLAN. Dieser Commit ist keine Ursachenbehebung für gemeldete Abbrüche.
- Rückgängig machen: Kapazitätscommit revertieren; davon getrennte Verbindungsänderungen nicht zurückrollen.
