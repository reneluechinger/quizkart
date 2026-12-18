# Grand Prix (Punkteserie) | Mini Nonen

- Im normalen GitHub-Host sind Einzelrennen, Grand Prix und K.-o.-Turnier getrennte Formate. Der Grand Prix hat vier Läufe; Vorgabe sind zwei Runden pro Lauf, vor dem ersten Start einstellbar. Die erste Strecke wählt die Lehrperson, danach zieht der Host drei weitere verschiedene Strecken. Zwischen den Läufen startet die Lehrperson mit einem Klick.
- Alle verfügbaren Personen bleiben in der Serie, ohne Ausscheidung. Neu Beigetretene sammeln ab ihrem Einstieg. Beim Wiedereinstieg bleibt der Punktestand erhalten, wenn Name und bestehender Session-Token übereinstimmen, auch bei neuer Transport-/Kart-ID. Ein fremder Token mit demselben Namen übernimmt keine Punkte. Der Host hält bis zu 24 Plätze; im PeerJS-Grand-Prix fahren keine Bots.
- Punkte 15/12/10/9/8/7/6/5/4/3/2/1, ab Rang 13 null. Automatisch zählt nur der Zieleinlauf. Mit «Rennen beenden und aktuellen Stand werten» bewertet die Lehrperson ausdrücklich den Zwischenstand; getrennte Personen ohne Zieleinlauf zählen nicht. Bei Gleichstand entscheiden mehr Siege, mehr zweite Plätze usw., dann der jüngste bessere gewertete Rang. Exakt gleiche Ergebnisse teilen den Rang.
- Zwischenstand und Gesamtwertung erscheinen in der Host-Leiste und auf den Geräten. Die normale Einzelrangliste bleibt vom Punktefenster aus erreichbar. Solo ist als lokale Punkteserie mit Bots nutzbar; diese behalten ihre Bot-Nummern zwischen den Rennen, die Seitenleiste erscheint nach der Wertung wieder.
- Adapter: quizkart-grand-prix.js, Styles: quizkart-grand-prix.css. Kleine zuverlässige Nachrichten nur bei Rundenstart, Wertung oder Beitritt, keine Punkte oder Identitätsdaten in NetLite. Tokens bleiben ausschliesslich lokal am Host/Room. Die Spielleitung bleibt wie gewohnt im Hostfenster; ein neuer Room hat keine alte Punktewertung. Der separate experimentelle Server ist nicht Ziel dieses Adapters.

## Prüfen
- node --test netlite-tests/grand-prix.test.cjs netlite-tests/grand-prix.engine.test.cjs
- CHROME_PATH=/pfad/chromium node netlite-tests/tournament-courses.test.cjs
- Kein Test auf physischen iPads oder im Schul-WLAN.
