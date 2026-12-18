# Quiz Kart: separater Rennserver (Mini Nonen)

## Ausprobieren und verwenden

1. Node.js 22+ verwenden. Im Projektordner `npm --prefix race-server ci`, dann
   `npm --prefix race-server start`. Auf diesem Computer `http://localhost:8080`
   öffnen (alternativ `http://127.0.0.1:8080`).
2. **Host** wählen, den lokal im Terminal angezeigten
   Lehrpersonen-Schlüssel eingeben und **Rennraum öffnen** klicken.
3. **Einladungslink** kopieren (enthält den Raumcode, niemals den Schlüssel).
   Im gehosteten Modus benutzen alle denselben HTTPS-Host. Die Lernenden
   brauchen kein Konto. Rufnamen oder Nicknames reichen.
4. Für 24 Lernende Bots auf 0 setzen. Der Lehrer-Tab ist Steuerung und
   Beameransicht. Will die Lehrperson mitfahren, kann sie separat als Gast auf
   einem freien Startplatz teilnehmen.

## Online bereitstellen (nicht GitHub Pages)

GitHub Pages führt kein Node aus. `Dockerfile` und `render.yaml` sind für
einen einzelnen externen Rennserver vorbereitet. Der Server liefert dieselben
Quiz-Kart-Dateien zusammen mit seinem WebSocket aus; es braucht kein Cross-Origin
Setup und keine Änderung am bisherigen Pages-Link.

- Render: Blueprint dieses Repositorys, Frankfurt und Plan `free`.
  `TEACHER_KEY` wird vom Hoster generiert und bleibt in dessen Environment.
  Diesen Schlüssel nur der Lehrperson geben, nie in Git oder im Einladungscode
  hinterlegen. `RENDER_EXTERNAL_URL` setzt die erlaubte Origin automatisch.
  Manuelles Deployment statt automatischem Neustart beim nächsten Commit.
- Alternativer eigener Host: Container mit `TEACHER_KEY` (mindestens 16
  zufällige Zeichen), `PUBLIC_ORIGIN=https://…` (kein Schrägstrich am Schluss)
  und TLS-Proxy davor. HTTPS und Upgrade für `/race/v1` müssen auf denselben
  Prozess zeigen. `GET /healthz` prüft die Bereitstellung. Ein Prozess, keine
  Replikate. Hinter einem selbst kontrollierten Proxy ist
  `TRUST_PROXY=1` optional für IP-Limits; nur einschalten, wenn der
  vorgelagerte Proxy die Herkunft zuverlässig setzt.
- Der Gratisdienst kann im Leerlauf einschlafen oder neu starten. Für den
  ersten Klassentest die Seite vor der Lektion öffnen. Keine Deploys mitten
  im Rennen. Netzwerkfreigabe und Stabilität in Safari im konkreten Schul-WLAN
  sind nicht durch Cloudtests belegt.

## Architektur

- `index.html` wählt den neuen Weg nur bei der vom Server gesetzten Meta-Markierung.
  Standard-Pages, NetLite/WebRTC und der Einzelspieler bleiben erhalten.
- `race-server/engine.cjs` lädt den bestehenden Physik-/Quiz-Kern aus
  `index.html` ohne seine UI. Derselbe Track-Code (inkl. Dust Bowl Arena) und
  dieselbe NetLite-Kodierung. Eine Laufzeit pro Raum, damit sich Strecken nicht
  gegenseitig überschreiben. Die bisherigen begrenzten Positionsmeldungen der
  Clients bleiben aus Gründen des Spielgefühls erhalten.
- `race-server/server.cjs`: Simulation mit kleinen Schritten bis 60 Hz;
  NetLite-Updates ca. 12/s. Neue Snapshots werden bei Rückstau übersprungen,
  damit nicht zusätzlich alte Pakete auflaufen. WebSocket bleibt TCP, daher
  keine Garantie gegen die Wartezeit bereits gesendeter Pakete.
- Der Server trennt Lehrpersonen-Schlüssel, Raumcode und Wiederanmeldetoken.
  Reservierter Gastplatz bleibt beim Wechsel derselben Sitzung erhalten.
  Direkte Gastbefehle können das Rennen nicht steuern. Räume, Namen,
  Quizstände und Ergebnisse liegen nur im Arbeitsspeicher, nicht in DB oder
  Anwendungslogs. Beim Schliessen, bei Ablauf (spätestens drei Stunden) oder
  Prozessneustart gehen sie verloren. Beim Hosting fallen technisch bedingte
  Netzmetadaten beim Anbieter an. Keine Realnamen zur Erprobung nötig.
- Wenn der Lehrer-Tab weg ist, rechnet der Server weiter. Erneutes Öffnen im
  gleichen Tab stellt die Steuerung wieder her; ohne sein Sitzungstoken
  kann niemand die laufende Lehreransicht übernehmen.

## Prüfen / Übergabe an Claude

`npm --prefix race-server test` prüft die gemeinsame Engine, 24 echte
WebSocket-Verbindungen, Ablehnung der 25. Aufnahme, Rechte, Weiterfahren ohne
Lehreransicht, Rejoin, Pause und Resultat. `QK_HOLD_SECONDS=130` schaltet den
Dauertest ein. Mit `CHROME_PATH` und installiertem `playwright-core` deckt
`node race-server/browser.test.cjs` die Bedienung im Browser ab. Der bestehende
`netlite-tests/browser.test.cjs` prüft den alten Pages-Pfad separat. Im Entwicklungstest blieben 24 echte WebSockets 130 Sekunden ohne unerwarteten Unterbruch offen. Beim Browser-Test lief das Rennen nach dem Schliessen der Lehreransicht weiter. Noch offen: veröffentlichter TLS-Endpunkt und Test mit iPads im Schul-WLAN.

Wenn der HTML-Kern neu verschleiert oder umgebaut wird, die absichtlich
überprüfte Grenze vor dem ersten DOM-Helper in `engine.cjs` und die beiden
Einbindungspunkte in `index.html` nachführen; die Engine-Tests müssen vor einem
Deployment grün sein. Für einen Rollback nicht die Klassenlinks vermischen:
Den bisherigen GitHub-Pages-Link verwenden oder dieses Feature per eigenem
Commit zurücknehmen.

### Nachträglicher Beitritt

Der gemeinsame Rennkern nimmt Gäste auch im Countdown oder laufenden Rennen
auf. Sie starten ohne Vorsprung bei der Startlinie. Wenn alle 24 Karts belegt
sind, weicht bei Bedarf ein Bot; menschliche Plätze bleiben geschützt,
einschliesslich der reservierten Karts abgetrennter Fahrer. Sind alle 24
menschlich belegt, wird der Beitritt klar abgelehnt. Ein Wiederbeitritt auf den
eigenen Platz ändert weder Kart noch Rennfortschritt. Beamer-/Lehreransicht
bleibt weiterhin verfügbar. Diese Änderung gilt auch für GitHub Pages.
