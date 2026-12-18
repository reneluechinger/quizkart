# Quiz Kart: kein Zurückspringen beim Turbo

Zwei Auslöser im gemeinsamen Spielcode von Solo, PeerJS und Rennserver, überprüft auf Basis `76fe4945`:

1. Der Mehrspieler-Client sprang bei einer Abweichung von über 160 Streckeneinheiten zum älteren Hostpunkt. Bei einem gleichgerichteten Turbo auf dem Boden konnte der Abstand gross sein, ohne dass ein Sturz oder eine andere erzwungene Korrektur vorlag. Der Client holt eine solche begrenzte Längsabweichung nun über die kommenden Vorwärtsschritte ab. Im Replay wurde aus 180 → 0 nun 180 → 180 mit anschliessendem Vorwärtsfahren. Querabweichungen, extrem grosse Abweichungen, Flug-/Abzweigzustände, Sturz und geänderte Autoritäts-Epoch behalten die bisherigen Korrekturen.
2. Wenn ein autoritativer Turbo (Power-up, Pad oder Ultra) endet, lässt die Physik die bereits aufgebaute Geschwindigkeit kurz ausrollen. Ein Positionsbericht konnte sie aber im selben Moment abrupt auf den normalen Maximalwert kappen. Nun kann der Bericht die bereits simulierte Geschwindigkeit in diesem Ausrollfenster beibehalten, aber nicht erhöhen. Zustands-, Epoch-, Positions-, Hindernis-, Verzögerungs-, Distanz- und Korrekturbudgetprüfungen bleiben. Im Vergleich mit dem Basisspiel: vorher 442,5 → 278,25, neu 442,5 → 442,5 trotz höherer gemeldeter Geschwindigkeit.

Die Drahtformate für NetLite, JSON und Rennserver sind unverändert. KI/Grafik, Strecken, Sprung- und Kollisionsphysik sind nicht Teil dieser Änderung. Host und Gäste sollten vor dem nächsten Rennen neu laden oder die neue lokale HTML gemeinsam verwenden.

```sh
CHROME_PATH=/pfad/zu/chromium node render-sync-tests/turbo.browser.cjs
node --test netlite-tests/codec.test.cjs render-sync-tests/render-sync.test.cjs
```

Browser-Replay nutzt echte Spielklassen und kontrollierte Snapshots; kein Gerätetest im Schul-WLAN. Bei einem tatsächlichen Sturz oder einer echten Kollision kann das Kart weiterhin versetzt bzw. verzögert werden. Turbo-Rennen im Schul-WLAN nicht selbst beobachtet. Zum Rückbau nur diesen Patch revertieren.
