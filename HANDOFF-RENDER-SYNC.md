# Quiz Kart · Seltene Rückzieher bei fremden Karts

## Fehlerbild und belegte Ursache

Bei einem verspäteten Snapshot steigt die geschätzte Zwischenpuffer-Verzögerung. `performance.now() - Verzögerung` konnte dadurch gegenüber dem zuletzt gezeichneten Frame zurückspringen. Ein echtes Browser-Replay der bisherigen Quiz-Kart-Clientlogik zeigt eine fortschreitende Host-Position, die von 29,8 auf 28,8 gerenderte Einheiten zurückspringt. Der Patch zeichnet nach demselben Paket erneut 29,8, danach 31. Das ist ein reproduzierter Auslöser; die konkreten Schul-WLAN-Ereignisse wurden nicht aufgezeichnet.

Die alte Reihenfolgenprüfung lief zudem erst nach dem Streckenwechsel und behandelte sehr alte Pakete als Neustart. Im Replay konnte ein verspäteter Snapshot die Strecke wechseln, obwohl er sonst verworfen wurde. Ein 61 Nummern zu altes Paket wurde vollständig übernommen. Eine tatsächliche Wiederverbindung erzeugt ohnehin eine neue Client-Instanz.

## Überarbeitung von Mini Nonen

- `quizkart-render-sync.js` hält den gerenderten Zeitpunkt pro Client und Strecke monoton. Das Zeitfenster reicht nur vom ersten bis zum neuesten empfangenen Snapshot. Fehlen Daten, hält die Darstellung kurz, statt eine alte Pose erneut zu zeigen oder ins Blaue zu extrapolieren.
- Die Client-Version prüft Snapshot-Nummern vor jeder Mutation. Unnummerierte lokale Snapshots funktionieren weiterhin; neue Verbindungen starten mit frischer Sequenz.
- Bei eng aufeinander eintreffenden Paketen nutzt der Renderer das echte Intervall. Das vermeidet eine kleine künstliche Stufe am Ende des Interpolationspaars.
- Wechselt die vom Host bereits übermittelte Epoch, wird der neue Zustand nicht mit der alten Bahn vermischt. Eine tatsächliche Rückwärtsfahrt bleibt sichtbar.

## Grenzen

Host-Simulation, lokale Vorhersage und deren Abgleich, Physik, Kollisionen, Checkpoints, Paketstruktur, Sendetakt und `quizkart-netlite.js` sind unverändert. Es gibt keine zusätzliche Nachricht, keine Telemetrie und keine Abhängigkeit. Da die lokale Vorhersage unangetastet bleibt, lässt sich aus diesem Test keine Aussage über alle möglichen Rückzüge des eigenen Karts machen. Das Schul-WLAN sollte erneut mit den betroffenen Geräten ausprobiert werden.

## Prüfungen

```sh
node --test render-sync-tests/render-sync.test.cjs netlite-tests/codec.test.cjs
CHROME_PATH=/pfad/zu/chromium node render-sync-tests/browser-replay.cjs
CHROME_PATH=/pfad/zu/chromium node netlite-tests/browser.test.cjs
```

Browser-Replay vergleicht dieselben lokalen Snapshots in der Baseline `96da0b5` und der neuen Spielseite. Es prüft Rücksprung, Wiederanlaufen, falschen Streckenwechsel, alte Pakete, gleichzeitige Burst-Lieferung, echtes Rückwärtsfahren und Host-Epoch-Wechsel. Der separate NetLite-Test prüft die bestehende Mehrspielerlogik mit simuliertem Transport. Basis des Grafik-Upgrades und Änderungen der Fragenbank sind nicht Teil dieses Patches.

## Schüler-HUD: Top 3
Die Rangliste nutzt die bestehenden Host-Rangpositionen im Snapshot und die bereits vorhandenen Namen im Renn-Roster. Kein zusätzliches Paket, keine zweite Rangberechnung, kein Speichern und keine Anzeige ausserhalb des aktiven Rennens. Eigenes Kart als «Du»; fremde Namen nur aus dem jeweiligen Rennen. Aktualisiert den DOM-Inhalt nur, wenn sich der angezeigte Zwischenstand ändert. Unit-Test in `top3-tests`, Prüfung mit echten Browserseiten im simulierten Mehrspieler-Test. Ergänzung von Mini Nonen am 17. Dezember 2026.
