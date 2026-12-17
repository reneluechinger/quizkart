# Handoff für Claude und den nächsten Test
Stand: 17. Dezember 2026 · Quiz-Kart 3D · NetLite von Mini Nonen · Basis `0d873adfb636e0b74a696aeb119b9d50ae9cf8c6`.

## Ziel und Umfang
Das bestehende Quiz-Kart-Spielgefühl erhalten und weniger Daten vom Host zu den Karts senden. Änderungen betreffen dieses Repository, nicht NonenKart und nicht Quiz-Kart Apex. Der geprüfte Code aus `netlite-test` wurde auf `main` übernommen. Das frühere Patch-Skript ist nicht nötig. Der iPad-Test im Schul-WLAN bleibt offen.

## Änderungen
- `quizkart-netlite.js`: verlustfreier Binärcodec v1 für die schnellen Host-Rennsnapshots (`t: s`). Zahlen werden nur gepackt, wenn sie sich exakt rekonstruieren lassen. Frames werden begrenzt und geprüft. Unbekannte Formen fallen beim Host auf JSON zurück.
- `index.html`: Clients melden `metadata.qkSnap` beim Join an. Der Host kodiert einmal pro Snapshot und verwendet denselben Puffer pro kompatiblem Empfänger. Alte Hosts und Clients brauchen keine Aktualisierung ihres Formats. Der neue Client akzeptiert auch JSON.
- Bei fehlendem schnellen Kanal greift der bisherige zuverlässige Transport. Der Client meldet einen Aufbaufehler per `nofast`; der neue Host verhindert, dass ein verspätetes Channel-Open diesen Fallback aufhebt.
- Unverändert: Fahrphysik, Steuerung, Grafik, Vorhersage, Interpolation, Sendeintervalle, Positionen vom Client zum Host und zuverlässige Spielereignisse (Frage/Antwort, Lobby, Rangliste). `?qknet=legacy` am Host schaltet die Binärpakete für den nächsten Raum ab; der Fallback-Fix bleibt aktiv.
- `netlite-tests/`: Codec- und Browsertests. Der Browsertest aktiviert die 2D-Ansicht und benutzt eine lokale Transportsimulation. Die Test-Schnittstelle für Kart-Pickup wird nur in dieser Testdatei hinzugefügt, nicht im produktiven Spiel.

## Verifikation
24 paarweise verglichene Snapshots aus einem simulierten Chromium-Rennen mit drei Test-Clients und 17 Bots: **28'558 → 15'006 Bytes**, **47,5 % weniger Nutzdaten** für diese Pakete; alle dekodierten Zustände waren identisch. Kein Nachweis über CPU, gesamtes WLAN-Datenvolumen oder Latenz.

Geprüft: Alt/Neu in beide Richtungen, URL-Rückfall, zuverlässiger Fallback, Beschleunigen, Pause/Fortsetzen, Quizfrage/Antwort und Rangliste. 5/5 Codec-Tests bestanden. Ein Versuch mit echtem WebRTC im Testsystem blieb bereits auf der Originalversion beim Verbindungsaufbau stehen. Safari/iPadOS, Schul-WLAN und Klassenlast mit physischen Geräten sind offen.

```sh
node --test netlite-tests/codec.test.cjs
npm install --no-save playwright-core three@0.128.0
CHROME_PATH=/pfad/zu/chromium node netlite-tests/browser.test.cjs
```

Der Browsertest liest die unveränderte Vergleichsseite aus dem obigen Basis-Commit. Alternativ `QK_LEGACY_HTML` auf die originale HTML-Datei setzen, wenn die Git-Historie fehlt.

## Nächster Schritt
1. Für einen echten Test einen Mac als Host und ein iPad als Gast verwenden, möglichst im Schul-WLAN und auf einem erreichbaren HTTPS-Testhost. Einmal mit NetLite und einmal mit `?qknet=legacy`, jeweils mit neuem Raum. Prüfen: Beitritt, Lenkung plus Gas, Fremdkart-Bewegung, Frage/Antwort, Pause und Wiederbeitritt.
2. Falls es weiter ruckelt, zuerst feststellen, ob der schnelle Kanal überhaupt genutzt wird. Beim zuverlässigen Fallback den Rückstau alter Snapshots messen, bevor Sendetakt oder Physik geändert werden.
3. Änderungen für einen Vergleich separat committen. Gerätetest und neue Messwerte in diesem Protokoll ergänzen.
